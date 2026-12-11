param(
    [string]$Root = $PSScriptRoot,
    [int]$Port = 0
)

$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
Add-Type -AssemblyName System.Net.Http
try {
    [Console]::OutputEncoding = [System.Text.Encoding]::UTF8
} catch {}

if ([string]::IsNullOrWhiteSpace($Root)) {
    $Root = (Get-Location).Path
}
$Root = [System.IO.Path]::GetFullPath($Root)

function Read-DotEnv {
    param([string]$BaseDir)
    $map = @{}
    foreach ($name in @(".env", ".env.local")) {
        $file = Join-Path $BaseDir $name
        if (-not (Test-Path $file -PathType Leaf)) { continue }
        foreach ($rawLine in [System.IO.File]::ReadAllLines($file, [System.Text.Encoding]::UTF8)) {
            $line = $rawLine.Trim()
            if ([string]::IsNullOrWhiteSpace($line) -or $line.StartsWith("#")) { continue }
            $idx = $line.IndexOf("=")
            if ($idx -lt 1) { continue }
            $key = $line.Substring(0, $idx).Trim()
            $val = $line.Substring($idx + 1).Trim()
            if (($val.StartsWith('"') -and $val.EndsWith('"')) -or ($val.StartsWith("'") -and $val.EndsWith("'"))) {
                if ($val.Length -ge 2) { $val = $val.Substring(1, $val.Length - 2) }
            }
            $map[$key] = $val
        }
    }
    return $map
}

function Get-HfToken {
    $envMap = Read-DotEnv -BaseDir $Root
    $token = ""
    if ($envMap.ContainsKey("HF_TOKEN") -and -not [string]::IsNullOrWhiteSpace($envMap["HF_TOKEN"])) {
        $token = $envMap["HF_TOKEN"].Trim()
    } elseif (-not [string]::IsNullOrWhiteSpace($env:HF_TOKEN)) {
        $token = $env:HF_TOKEN.Trim()
    }
    if ($token -match "^hf_x+$") { return "" }
    return $token
}

function Send-JsonResponse {
    param(
        [System.Net.HttpListenerResponse]$Response,
        [int]$StatusCode,
        [object]$Payload
    )
    $json = $Payload | ConvertTo-Json -Depth 10 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    $Response.StatusCode = $StatusCode
    $Response.ContentType = "application/json; charset=utf-8"
    $Response.AddHeader("Cache-Control", "no-store")
    $Response.ContentLength64 = $bytes.Length
    $Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $Response.Close()
}

function New-HttpClient {
    param([string]$Token, [int]$TimeoutSeconds = 180)
    $client = New-Object System.Net.Http.HttpClient
    $client.Timeout = [TimeSpan]::FromSeconds($TimeoutSeconds)
    $client.DefaultRequestHeaders.UserAgent.ParseAdd("TocMay-LocalTryOn/1.0")
    if (-not [string]::IsNullOrWhiteSpace($Token)) {
        $client.DefaultRequestHeaders.Authorization = New-Object System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", $Token)
    }
    return $client
}

function Invoke-GradioUpload {
    param(
        [System.Net.Http.HttpClient]$Client,
        [string]$BaseUrl,
        [byte[]]$ImageBytes,
        [string]$MimeType
    )
    $ext = switch ($MimeType) {
        "image/png"  { "png" }
        "image/webp" { "webp" }
        default      { "jpg" }
    }
    $multipart = New-Object System.Net.Http.MultipartFormDataContent
    $fileContent = New-Object System.Net.Http.ByteArrayContent -ArgumentList (,$ImageBytes)
    $fileContent.Headers.ContentType = New-Object System.Net.Http.Headers.MediaTypeHeaderValue($MimeType)
    $multipart.Add($fileContent, "files", "portrait.$ext")

    try {
        $resp = $Client.PostAsync("$BaseUrl/gradio_api/upload", $multipart).GetAwaiter().GetResult()
        $body = $resp.Content.ReadAsStringAsync().GetAwaiter().GetResult()
        if (-not $resp.IsSuccessStatusCode) {
            throw "Upload lỗi HTTP $([int]$resp.StatusCode): $body"
        }
        $paths = $body | ConvertFrom-Json
        if ($paths -is [string]) { return $paths }
        if ($paths.Count -ge 1) { return [string]$paths[0] }
        throw "Upload không trả về đường dẫn tệp: $body"
    } finally {
        $fileContent.Dispose()
        $multipart.Dispose()
    }
}

function Invoke-GradioInfer {
    param(
        [hashtable]$SpaceConfig,
        [byte[]]$ImageBytes,
        [string]$MimeType,
        [string]$Prompt,
        [string]$Token,
        [int]$ImageWidth = 768,
        [int]$ImageHeight = 768
    )
    $baseUrl = $SpaceConfig.BaseUrl
    $modelName = $SpaceConfig.Name
    $seed = Get-Random -Minimum 1 -Maximum 2147483646
    $sw = [System.Diagnostics.Stopwatch]::StartNew()

    # Giữ đúng tỷ lệ ảnh gốc, làm tròn bội số 32 trong khoảng 512..1024
    $w = [Math]::Max(512, [Math]::Min(1024, [int]([Math]::Round($ImageWidth / 32.0) * 32)))
    $h = [Math]::Max(512, [Math]::Min(1024, [int]([Math]::Round($ImageHeight / 32.0) * 32)))

    $client = New-HttpClient -Token $Token -TimeoutSeconds 180
    try {
        $uploadedPath = Invoke-GradioUpload -Client $client -BaseUrl $baseUrl -ImageBytes $ImageBytes -MimeType $MimeType
        $ext = switch ($MimeType) {
            "image/png"  { "png" }
            "image/webp" { "webp" }
            default      { "jpg" }
        }
        $fileData = [ordered]@{
            path      = $uploadedPath
            url       = "$baseUrl/gradio_api/file=$uploadedPath"
            orig_name = "portrait.$ext"
            mime_type = $MimeType
            is_stream = $false
            meta      = [ordered]@{ _type = "gradio.FileData" }
        }

        $dataList = New-Object System.Collections.ArrayList
        switch ($SpaceConfig.Kind) {
            "flux-kontext" {
                [void]$dataList.Add($fileData)
                [void]$dataList.Add($Prompt)
                [void]$dataList.Add([int]$seed)
                [void]$dataList.Add($false)
                [void]$dataList.Add([double]2.8)
                [void]$dataList.Add([int]28)
            }
            "qwen-edit" {
                [void]$dataList.Add($fileData)
                [void]$dataList.Add($Prompt)
                [void]$dataList.Add([int]$seed)
                [void]$dataList.Add($false)
                [void]$dataList.Add([double]4.0)
                [void]$dataList.Add([int]36)
                [void]$dataList.Add($false)
            }
            "qwen-edit-gallery" {
                $gallery = New-Object System.Collections.ArrayList
                [void]$gallery.Add([ordered]@{ image = $fileData; caption = $null })
                [void]$dataList.Add($gallery)
                [void]$dataList.Add($Prompt)
                [void]$dataList.Add([int]$seed)
                [void]$dataList.Add($false)
                [void]$dataList.Add([double]4.0)
                [void]$dataList.Add([int]36)
                [void]$dataList.Add([int]$h)
                [void]$dataList.Add([int]$w)
                [void]$dataList.Add($false)
            }
        }

        $payloadObj = [ordered]@{ data = $dataList }
        $payloadJson = $payloadObj | ConvertTo-Json -Depth 12 -Compress
        $jsonContent = New-Object System.Net.Http.StringContent($payloadJson, [System.Text.Encoding]::UTF8, "application/json")
        try {
            $callResp = $client.PostAsync("$baseUrl/gradio_api/call/infer", $jsonContent).GetAwaiter().GetResult()
            $callBody = $callResp.Content.ReadAsStringAsync().GetAwaiter().GetResult()
            if (-not $callResp.IsSuccessStatusCode) {
                throw "Gọi infer lỗi HTTP $([int]$callResp.StatusCode): $callBody"
            }
            $callData = $callBody | ConvertFrom-Json
            $eventId = $callData.event_id
            if ([string]::IsNullOrWhiteSpace($eventId)) {
                throw "Không nhận được event_id từ $modelName"
            }
        } finally {
            $jsonContent.Dispose()
        }

        # Đọc luồng SSE trả về kết quả
        $reqMsg = New-Object System.Net.Http.HttpRequestMessage([System.Net.Http.HttpMethod]::Get, "$baseUrl/gradio_api/call/infer/$eventId")
        $sseResp = $client.SendAsync($reqMsg, [System.Net.Http.HttpCompletionOption]::ResponseHeadersRead).GetAwaiter().GetResult()
        try {
            if (-not $sseResp.IsSuccessStatusCode) {
                $errTxt = $sseResp.Content.ReadAsStringAsync().GetAwaiter().GetResult()
                throw "SSE lỗi HTTP $([int]$sseResp.StatusCode): $errTxt"
            }

            $stream = $sseResp.Content.ReadAsStreamAsync().GetAwaiter().GetResult()
            $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::UTF8)
            $currentEvent = ""
            $completeDataJson = $null
            $errorDetail = $null
            $sseLog = New-Object System.Collections.ArrayList

            try {
                while (-not $reader.EndOfStream) {
                    $line = $reader.ReadLine()
                    if ($null -eq $line) { break }
                    if ($line -and $sseLog.Count -lt 20) { [void]$sseLog.Add($line) }
                    if ($line.StartsWith("event:")) {
                        $currentEvent = $line.Substring(6).Trim()
                    } elseif ($line.StartsWith("data:")) {
                        $dataPart = $line.Substring(5).Trim()
                        if ($currentEvent -eq "complete") {
                            $completeDataJson = $dataPart
                            break
                        } elseif ($currentEvent -eq "error") {
                            $errorDetail = $dataPart
                            break
                        }
                    }
                }
            } finally {
                $reader.Dispose()
                $stream.Dispose()
            }

            if ($null -ne $errorDetail) {
                throw "$modelName trả về lỗi: $errorDetail | SSE: $($sseLog -join ' ; ')"
            }
            if ([string]::IsNullOrWhiteSpace($completeDataJson)) {
                throw "$modelName đóng kết nối trước khi trả ảnh kết quả."
            }

            $resultArray = $completeDataJson | ConvertFrom-Json
            $imgInfo = $null
            if ($SpaceConfig.Kind -eq "qwen-edit-gallery") {
                if ($resultArray.Count -ge 1 -and $resultArray[0].Count -ge 1) {
                    $firstItem = $resultArray[0][0]
                    if ($firstItem.PSObject.Properties["image"]) {
                        $imgInfo = $firstItem.image
                    } else {
                        $imgInfo = $firstItem
                    }
                }
            } else {
                if ($resultArray.Count -ge 1) {
                    $imgInfo = $resultArray[0]
                }
            }

            if ($null -eq $imgInfo) {
                throw "$modelName không trả về đối tượng ảnh hợp lệ."
            }

            $outUrl = ""
            if ($imgInfo.PSObject.Properties["url"] -and -not [string]::IsNullOrWhiteSpace($imgInfo.url)) {
                $outUrl = [string]$imgInfo.url
            } elseif ($imgInfo.PSObject.Properties["path"] -and -not [string]::IsNullOrWhiteSpace($imgInfo.path)) {
                $outUrl = "$baseUrl/gradio_api/file=$($imgInfo.path)"
            }
            if ([string]::IsNullOrWhiteSpace($outUrl)) {
                throw "$modelName không có đường dẫn ảnh đầu ra."
            }

            # Tải ảnh kết quả về và chuyển thành Data URL
            $imgResp = $client.GetAsync($outUrl).GetAwaiter().GetResult()
            if (-not $imgResp.IsSuccessStatusCode) {
                throw "Không tải được ảnh kết quả từ $modelName (HTTP $([int]$imgResp.StatusCode))."
            }
            $outBytes = $imgResp.Content.ReadAsByteArrayAsync().GetAwaiter().GetResult()
            $outMime = "image/png"
            if ($imgResp.Content.Headers.ContentType -and $imgResp.Content.Headers.ContentType.MediaType) {
                $outMime = $imgResp.Content.Headers.ContentType.MediaType
            } elseif ($outUrl -match "\.webp($|\?)") {
                $outMime = "image/webp"
            } elseif ($outUrl -match "\.jpe?g($|\?)") {
                $outMime = "image/jpeg"
            }
            $outBase64 = [Convert]::ToBase64String($outBytes)
            $sw.Stop()

            return [ordered]@{
                imageDataUrl = "data:$outMime;base64,$outBase64"
                modelUsed    = $modelName
                seed         = $seed
                elapsedMs    = [int]$sw.ElapsedMilliseconds
            }
        } finally {
            $sseResp.Dispose()
            $reqMsg.Dispose()
        }
    } finally {
        $client.Dispose()
    }
}

$LOCAL_AI_URL = "http://127.0.0.1:8000"

function Invoke-LocalTryOn {
    param(
        [string]$BaseUrl,
        [string]$PayloadJson,
        [int]$TimeoutSeconds = 180
    )
    $client = New-Object System.Net.Http.HttpClient
    $client.Timeout = [TimeSpan]::FromSeconds($TimeoutSeconds)
    $content = New-Object System.Net.Http.StringContent($PayloadJson, [System.Text.Encoding]::UTF8, "application/json")
    try {
        $resp = $client.PostAsync("$BaseUrl/api/try-on", $content).GetAwaiter().GetResult()
        $text = $resp.Content.ReadAsStringAsync().GetAwaiter().GetResult()
        $parsed = $null
        if (-not [string]::IsNullOrWhiteSpace($text)) {
            try { $parsed = $text | ConvertFrom-Json } catch {}
        }
        return [ordered]@{
            StatusCode = [int]$resp.StatusCode
            Body       = $parsed
            RawText    = $text
        }
    } finally {
        $content.Dispose()
        $client.Dispose()
    }
}

$SPACES = @(
    @{
        Name    = "FLUX.1-Kontext-Dev"
        BaseUrl = "https://black-forest-labs-flux-1-kontext-dev.hf.space"
        Kind    = "flux-kontext"
    },
    @{
        Name    = "Qwen-Image-Edit-2511"
        BaseUrl = "https://qwen-qwen-image-edit-2511.hf.space"
        Kind    = "qwen-edit-gallery"
    },
    @{
        Name    = "Qwen-Image-Edit"
        BaseUrl = "https://qwen-qwen-image-edit.hf.space"
        Kind    = "qwen-edit"
    }
)

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".gif"  = "image/gif"
    ".webp" = "image/webp"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".mp3"  = "audio/mpeg"
    ".wav"  = "audio/wav"
    ".ogg"  = "audio/ogg"
    ".m4a"  = "audio/mp4"
    ".mp4"  = "video/mp4"
    ".pdf"  = "application/pdf"
    ".woff" = "font/woff"
    ".woff2"= "font/woff2"
    ".ttf"  = "font/ttf"
    ".txt"  = "text/plain; charset=utf-8"
    ".md"   = "text/markdown; charset=utf-8"
}

$initialEnv = Read-DotEnv -BaseDir $Root
if ($initialEnv.ContainsKey("LOCAL_AI_URL") -and -not [string]::IsNullOrWhiteSpace($initialEnv["LOCAL_AI_URL"])) {
    $LOCAL_AI_URL = $initialEnv["LOCAL_AI_URL"].Trim().TrimEnd('/')
}
if ($Port -le 0) {
    if ($initialEnv.ContainsKey("PORT") -and ($initialEnv["PORT"] -match "^\d+$")) {
        $Port = [int]$initialEnv["PORT"]
    } else {
        $Port = 8080
    }
}

$listener = $null
for ($p = $Port; $p -lt ($Port + 20); $p++) {
    $l = New-Object System.Net.HttpListener
    $l.Prefixes.Add("http://localhost:$p/")
    try {
        $l.Start()
        $listener = $l
        $Port = $p
        break
    } catch {
        $l.Close()
    }
}

if (-not $listener) {
    Write-Error "Không mở được cổng trong khoảng $Port..$($Port + 19)."
    exit 1
}

$hasTokenInit = -not [string]::IsNullOrWhiteSpace((Get-HfToken))
Write-Output "============================================================"
Write-Output "  TOC MAY — Web Local + AI Thu Toc (PowerShell Server)"
Write-Output "  URL:      http://localhost:$Port/"
Write-Output "  Thu toc:  http://localhost:$Port/#/thu-toc-ai"
Write-Output "  Local AI: $LOCAL_AI_URL (uu tien, tu fallback HF ZeroGPU)"
Write-Output "  HF_TOKEN: $(if ($hasTokenInit) { 'Da cau hinh' } else { 'Chua co (dan vao file .env de dung on dinh hon)' })"
Write-Output "============================================================"
[Console]::Out.Flush()

try {
    while ($listener.IsListening) {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $res = $ctx.Response

        try {
            $pathOnly = $req.Url.AbsolutePath

            # --- API: Kiểm tra trạng thái backend AI ---
            if ($pathOnly -eq "/api/try-on/status" -and $req.HttpMethod -eq "GET") {
                $tk = Get-HfToken
                Send-JsonResponse -Response $res -StatusCode 200 -Payload ([ordered]@{
                    ok       = $true
                    hasToken = (-not [string]::IsNullOrWhiteSpace($tk))
                    models   = @("FLUX.1-Kontext-Dev-Local", "FLUX.1-Kontext-Dev", "Qwen-Image-Edit-2511", "Qwen-Image-Edit")
                })
                continue
            }

            # --- API: Ghép kiểu tóc AI (Hybrid: Ưu tiên Local RTX 4070 Super -> Fallback HF ZeroGPU) ---
            if ($pathOnly -eq "/api/try-on") {
                if ($req.HttpMethod -eq "OPTIONS") {
                    $res.StatusCode = 204
                    $res.Close()
                    continue
                }
                if ($req.HttpMethod -ne "POST") {
                    Send-JsonResponse -Response $res -StatusCode 405 -Payload ([ordered]@{ ok = $false; error = "Chỉ hỗ trợ phương thức POST." })
                    continue
                }

                $reader = New-Object System.IO.StreamReader($req.InputStream, [System.Text.Encoding]::UTF8)
                $rawBody = $reader.ReadToEnd()
                $reader.Dispose()

                if ([string]::IsNullOrWhiteSpace($rawBody)) {
                    Send-JsonResponse -Response $res -StatusCode 400 -Payload ([ordered]@{ ok = $false; error = "Thiếu dữ liệu gửi lên." })
                    continue
                }

                $body = $rawBody | ConvertFrom-Json
                $imageData = [string]$body.imageBase64
                $prompt = [string]$body.prompt

                if ([string]::IsNullOrWhiteSpace($imageData) -or [string]::IsNullOrWhiteSpace($prompt)) {
                    Send-JsonResponse -Response $res -StatusCode 400 -Payload ([ordered]@{ ok = $false; error = "Vui lòng gửi kèm ảnh chân dung và thông tin kiểu tóc." })
                    continue
                }

                $mimeType = "image/jpeg"
                $base64Pure = $imageData
                if ($imageData -match "^data:(image/[a-zA-Z0-9.+-]+);base64,(.+)$") {
                    $mimeType = $Matches[1]
                    $base64Pure = $Matches[2]
                }

                try {
                    $imgBytes = [Convert]::FromBase64String($base64Pure)
                } catch {
                    Send-JsonResponse -Response $res -StatusCode 400 -Payload ([ordered]@{ ok = $false; error = "Ảnh gửi lên không đúng định dạng base64." })
                    continue
                }

                if ($imgBytes.Length -gt 10MB) {
                    Send-JsonResponse -Response $res -StatusCode 413 -Payload ([ordered]@{ ok = $false; error = "Ảnh quá lớn (tối đa 10 MB)." })
                    continue
                }

                $token = Get-HfToken
                $errors = New-Object System.Collections.ArrayList
                $successResult = $null
                $usedFallback = $false

                Write-Output "[$(Get-Date -Format 'HH:mm:ss')] [Try-On] Bat dau xu ly: $($body.productName) ($($body.colorName))"
                [Console]::Out.Flush()

                $reqWidth = if ($body.PSObject.Properties["width"] -and $body.width) { [int]$body.width } else { 768 }
                $reqHeight = if ($body.PSObject.Properties["height"] -and $body.height) { [int]$body.height } else { 768 }

                # --- Ưu tiên Local RTX 4070 Super (http://127.0.0.1:8000) ---
                try {
                    $localPayloadJson = $rawBody
                    if ($body.PSObject.Properties["userImageBase64"] -and -not [string]::IsNullOrWhiteSpace([string]$body.userImageBase64)) {
                        $localObj = $rawBody | ConvertFrom-Json
                        $localObj.imageBase64 = [string]$body.userImageBase64
                        if ($body.PSObject.Properties["localPrompt"] -and -not [string]::IsNullOrWhiteSpace([string]$body.localPrompt)) {
                            $localObj.prompt = [string]$body.localPrompt
                        }
                        $localPayloadJson = $localObj | ConvertTo-Json -Depth 10 -Compress
                    }

                    Write-Output "[$(Get-Date -Format 'HH:mm:ss')] [Try-On] -> Dang goi Local AI ($LOCAL_AI_URL)..."
                    [Console]::Out.Flush()

                    $localRes = Invoke-LocalTryOn -BaseUrl $LOCAL_AI_URL -PayloadJson $localPayloadJson -TimeoutSeconds 180

                    if ($localRes.StatusCode -eq 200 -and $null -ne $localRes.Body -and $localRes.Body.ok -eq $true -and $localRes.Body.imageDataUrl) {
                        $arcSim = ""
                        if ($localRes.Body.PSObject.Properties["metrics"] -and $null -ne $localRes.Body.metrics -and $localRes.Body.metrics.PSObject.Properties["arcfaceSimilarity"]) {
                            $arcSim = " | ArcFace=$($localRes.Body.metrics.arcfaceSimilarity)"
                        }
                        Write-Output "[$(Get-Date -Format 'HH:mm:ss')] [Try-On] OK voi Local AI ($($localRes.Body.mode)) trong $($localRes.Body.elapsedMs) ms$arcSim"
                        [Console]::Out.Flush()
                        Send-JsonResponse -Response $res -StatusCode 200 -Payload $localRes.Body
                        continue
                    }

                    if ($localRes.StatusCode -eq 400 -or $localRes.StatusCode -eq 422) {
                        $errDetail = "Ảnh đầu vào không hợp lệ."
                        $errCode = "INVALID_INPUT"
                        if ($null -ne $localRes.Body) {
                            if ($localRes.Body.PSObject.Properties["detail"] -and $localRes.Body.detail) {
                                $errDetail = [string]$localRes.Body.detail
                            }
                            if ($localRes.Body.PSObject.Properties["errorCode"] -and $localRes.Body.errorCode) {
                                $errCode = [string]$localRes.Body.errorCode
                            }
                        }
                        Write-Output "[$(Get-Date -Format 'HH:mm:ss')] [Try-On] Local AI bao loi dau vao ($($localRes.StatusCode)): $errDetail"
                        [Console]::Out.Flush()
                        Send-JsonResponse -Response $res -StatusCode $localRes.StatusCode -Payload ([ordered]@{
                            ok        = $false
                            error     = $errDetail
                            errorCode = $errCode
                        })
                        continue
                    }

                    Write-Output "[$(Get-Date -Format 'HH:mm:ss')] [Try-On] Local AI tra ve HTTP $($localRes.StatusCode) -> fallback sang HF ZeroGPU..."
                    [Console]::Out.Flush()
                } catch {
                    Write-Output "[$(Get-Date -Format 'HH:mm:ss')] [Try-On] Local AI offline/timeout ($($_.Exception.Message)) -> fallback sang HF ZeroGPU..."
                    [Console]::Out.Flush()
                }

                for ($i = 0; $i -lt $SPACES.Count; $i++) {
                    $sp = $SPACES[$i]
                    try {
                        Write-Output "[$(Get-Date -Format 'HH:mm:ss')] [Try-On] -> Dang goi $($sp.Name) (${reqWidth}x${reqHeight})..."
                        [Console]::Out.Flush()
                        $successResult = Invoke-GradioInfer -SpaceConfig $sp -ImageBytes $imgBytes -MimeType $mimeType -Prompt $prompt -Token $token -ImageWidth $reqWidth -ImageHeight $reqHeight
                        $usedFallback = ($i -gt 0)
                        Write-Output "[$(Get-Date -Format 'HH:mm:ss')] [Try-On] OK voi $($sp.Name) trong $($successResult.elapsedMs) ms"
                        [Console]::Out.Flush()
                        break
                    } catch {
                        $errMsg = $_.Exception.Message
                        if ($_.Exception.InnerException) {
                            $errMsg = "$errMsg ($($_.Exception.InnerException.Message))"
                        }
                        [void]$errors.Add("$($sp.Name): $errMsg")
                        Write-Output "[$(Get-Date -Format 'HH:mm:ss')] [Try-On] Loi $($sp.Name): $errMsg"
                        [Console]::Out.Flush()
                    }
                }

                if ($null -ne $successResult) {
                    Send-JsonResponse -Response $res -StatusCode 200 -Payload ([ordered]@{
                        ok           = $true
                        imageDataUrl = $successResult.imageDataUrl
                        modelUsed    = $successResult.modelUsed
                        usedFallback = $usedFallback
                        elapsedMs    = $successResult.elapsedMs
                        seed         = $successResult.seed
                    })
                } else {
                    $friendly = if ([string]::IsNullOrWhiteSpace($token)) {
                        "Chưa cấu hình HF_TOKEN trong file .env hoặc các máy chủ Hugging Face ZeroGPU đang quá tải. Hãy dán Hugging Face Read Token vào file .env rồi thử lại nhé."
                    } else {
                        "Cả 2 hệ thống AI miễn phí (FLUX.1-Kontext-Dev và Qwen-Image-Edit) hiện đang bận hoặc tạm hết lượt ZeroGPU trong ngày. Bạn vui lòng chờ một lát rồi bấm Tạo lại nhé."
                    }
                    Send-JsonResponse -Response $res -StatusCode 502 -Payload ([ordered]@{
                        ok      = $false
                        error   = $friendly
                        details = $errors
                    })
                }
                continue
            }

            # --- Phục vụ tệp tĩnh (Static files + Range cho audio MP3) ---
            $relPath = [System.Uri]::UnescapeDataString($pathOnly).TrimStart('/')
            if ([string]::IsNullOrEmpty($relPath)) {
                $relPath = "index.html"
            }

            # Chặn truy cập file nhạy cảm (.env, server.ps1)
            $lowerRel = $relPath.ToLowerInvariant()
            if ($lowerRel -eq ".env" -or $lowerRel -eq ".env.local" -or $lowerRel -eq "server.ps1" -or $lowerRel.StartsWith(".git")) {
                $res.StatusCode = 403
                $res.Close()
                continue
            }

            $localPath = [System.IO.Path]::GetFullPath((Join-Path $Root $relPath))
            if (-not $localPath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase)) {
                $res.StatusCode = 403
                $res.Close()
                continue
            }

            if (Test-Path $localPath -PathType Container) {
                $localPath = Join-Path $localPath "index.html"
            }

            if (-not (Test-Path $localPath -PathType Leaf)) {
                $res.StatusCode = 404
                $bytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                $res.ContentType = "text/plain; charset=utf-8"
                $res.ContentLength64 = $bytes.Length
                $res.OutputStream.Write($bytes, 0, $bytes.Length)
                $res.Close()
                continue
            }

            $ext = [System.IO.Path]::GetExtension($localPath).ToLowerInvariant()
            $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            $fileInfo = Get-Item $localPath
            $fileLength = $fileInfo.Length

            $res.ContentType = $contentType
            $res.AddHeader("Accept-Ranges", "bytes")
            $res.AddHeader("Cache-Control", "no-cache")

            $rangeHeader = $req.Headers["Range"]
            if ($rangeHeader -and $rangeHeader -match "^bytes=(\d*)-(\d*)$") {
                $start = if ($Matches[1] -ne "") { [long]$Matches[1] } else { 0 }
                $end = if ($Matches[2] -ne "") { [long]$Matches[2] } else { $fileLength - 1 }
                if ($end -ge $fileLength) { $end = $fileLength - 1 }
                if ($start -gt $end -or $start -lt 0) {
                    $res.StatusCode = 416
                    $res.AddHeader("Content-Range", "bytes */$fileLength")
                    $res.Close()
                    continue
                }
                $length = $end - $start + 1
                $res.StatusCode = 206
                $res.AddHeader("Content-Range", "bytes $start-$end/$fileLength")
                $res.ContentLength64 = $length

                if ($req.HttpMethod -ne "HEAD") {
                    $fs = [System.IO.File]::OpenRead($localPath)
                    try {
                        $fs.Seek($start, [System.IO.SeekOrigin]::Begin) | Out-Null
                        $buf = New-Object byte[] 65536
                        $remaining = $length
                        while ($remaining -gt 0) {
                            $toRead = [int][Math]::Min($buf.Length, $remaining)
                            $read = $fs.Read($buf, 0, $toRead)
                            if ($read -le 0) { break }
                            $res.OutputStream.Write($buf, 0, $read)
                            $remaining -= $read
                        }
                    } finally {
                        $fs.Dispose()
                    }
                }
                $res.Close()
            } else {
                $res.StatusCode = 200
                $res.ContentLength64 = $fileLength
                if ($req.HttpMethod -ne "HEAD") {
                    $fs = [System.IO.File]::OpenRead($localPath)
                    try {
                        $fs.CopyTo($res.OutputStream)
                    } finally {
                        $fs.Dispose()
                    }
                }
                $res.Close()
            }
        } catch {
            Write-Output "[$(Get-Date -Format 'HH:mm:ss')] [HTTP Error] $($_.Exception.Message)"
            [Console]::Out.Flush()
            try {
                Send-JsonResponse -Response $res -StatusCode 500 -Payload ([ordered]@{
                    ok    = $false
                    error = "Lỗi máy chủ nội bộ: $($_.Exception.Message)"
                })
            } catch {
                try { $res.Close() } catch {}
            }
        }
    }
} finally {
    $listener.Stop()
    $listener.Close()
}