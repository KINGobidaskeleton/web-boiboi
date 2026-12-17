param(
    [string]$Root = (Split-Path -Parent $PSScriptRoot)
)

$ErrorActionPreference = "Stop"

$outPath = Join-Path $Root "knowledge.json"

# Dữ liệu nằm ở nhiều tệp: HTML (FAQ), js/config.js (PRODUCTS, CONTACT_INFO, IMAGE_CONFIG),
# js/app.js (PRICES, COLORS, ACCESSORIES, DESIGN_SIZES, phí ship). Ghép lại rồi trích như cũ.
$sourceFiles = @("index.html", "js/config.js", "js/app.js")
$html = ""
foreach ($rel in $sourceFiles) {
    $path = Join-Path $Root $rel
    if (-not (Test-Path $path -PathType Leaf)) {
        throw "Không tìm thấy $rel tại: $path"
    }
    $html += [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8) + "`n"
}

function Extract-BalancedBlock {
    param(
        [string]$Source,
        [string]$AnchorPattern,
        [char]$OpenChar,
        [char]$CloseChar
    )
    $m = [regex]::Match($Source, $AnchorPattern)
    if (-not $m.Success) {
        throw "Không tìm thấy khối dữ liệu khớp mẫu: $AnchorPattern"
    }
    $start = $Source.IndexOf($OpenChar, $m.Index)
    if ($start -lt 0) {
        throw "Không tìm thấy ký tự mở '$OpenChar' cho mẫu: $AnchorPattern"
    }
    $depth = 0
    $inStr = $false
    $strChar = [char]0
    $escaped = $false

    for ($i = $start; $i -lt $Source.Length; $i++) {
        $ch = $Source[$i]
        if ($inStr) {
            if ($escaped) {
                $escaped = $false
            } elseif ($ch -eq '\') {
                $escaped = $true
            } elseif ($ch -eq $strChar) {
                $inStr = $false
            }
            continue
        }
        if ($ch -eq '"' -or $ch -eq "'") {
            $inStr = $true
            $strChar = $ch
            continue
        }
        if ($ch -eq $OpenChar) {
            $depth++
        } elseif ($ch -eq $CloseChar) {
            $depth--
            if ($depth -eq 0) {
                return $Source.Substring($start, $i - $start + 1)
            }
        }
    }
    throw "Khối dữ liệu không đóng đúng cặp '$OpenChar'/'$CloseChar' cho mẫu: $AnchorPattern"
}

function ConvertFrom-JsLiteral {
    param(
        [string]$JsText,
        [hashtable]$Replacements = @{}
    )
    $s = $JsText
    # Xóa comment kiểu /* ... */ và // ...
    $s = [regex]::Replace($s, '/\*[\s\S]*?\*/', '')
    $s = [regex]::Replace($s, '(?m)^\s*//.*$', '')
    # Thay thế các tham chiếu biến đơn giản (VD: IMAGE_CONFIG.menu.wig01)
    foreach ($k in $Replacements.Keys) {
        $s = $s.Replace($k, $Replacements[$k])
    }
    # Đưa tên thuộc tính chưa có ngoặc kép về JSON hợp lệ
    $s = [regex]::Replace($s, '([\{,]\s*)([A-Za-z_][A-Za-z0-9_]*)(\s*:)', '$1"$2"$3')
    # Xóa dấu phẩy thừa trước ] hoặc }
    $s = [regex]::Replace($s, ',\s*([\]}])', '$1')
    return ($s | ConvertFrom-Json)
}

# 1. Đọc IMAGE_CONFIG.menu để giải ánh xạ ảnh sản phẩm
$imageConfigRaw = Extract-BalancedBlock -Source $html -AnchorPattern 'const\s+IMAGE_CONFIG\s*=' -OpenChar '{' -CloseChar '}'
$imageConfig = ConvertFrom-JsLiteral -JsText $imageConfigRaw
$imgMap = @{}
if ($imageConfig.menu) {
    foreach ($prop in $imageConfig.menu.PSObject.Properties) {
        $escapedVal = ($prop.Value -replace '\\', '\\' -replace '"', '\"')
        $imgMap["IMAGE_CONFIG.menu.$($prop.Name)"] = "`"$escapedVal`""
    }
}

# 2. Đọc PRODUCTS, PRICES, COLORS, ACCESSORIES, DESIGN_SIZES, CONTACT_INFO
$productsRaw = Extract-BalancedBlock -Source $html -AnchorPattern 'const\s+PRODUCTS\s*=' -OpenChar '[' -CloseChar ']'
$productsJs = ConvertFrom-JsLiteral -JsText $productsRaw -Replacements $imgMap

$pricesRaw = Extract-BalancedBlock -Source $html -AnchorPattern 'const\s+PRICES\s*=' -OpenChar '{' -CloseChar '}'
$pricesJs = ConvertFrom-JsLiteral -JsText $pricesRaw

$colorsRaw = Extract-BalancedBlock -Source $html -AnchorPattern 'const\s+COLORS\s*=' -OpenChar '[' -CloseChar ']'
$colorsJs = ConvertFrom-JsLiteral -JsText $colorsRaw

$accessoriesRaw = Extract-BalancedBlock -Source $html -AnchorPattern 'const\s+ACCESSORIES\s*=' -OpenChar '[' -CloseChar ']'
$accessoriesJs = ConvertFrom-JsLiteral -JsText $accessoriesRaw

$sizesRaw = Extract-BalancedBlock -Source $html -AnchorPattern 'const\s+DESIGN_SIZES\s*=' -OpenChar '[' -CloseChar ']'
$sizesJs = ConvertFrom-JsLiteral -JsText $sizesRaw

$contactRaw = Extract-BalancedBlock -Source $html -AnchorPattern 'const\s+CONTACT_INFO\s*=' -OpenChar '{' -CloseChar '}'
$contactJs = ConvertFrom-JsLiteral -JsText $contactRaw

# 3. Đọc SHIPPING_FEE & FREE_SHIPPING_FROM
$shipFee = 30000
$mFee = [regex]::Match($html, 'const\s+SHIPPING_FEE\s*=\s*(\d+)')
if ($mFee.Success) { $shipFee = [int]$mFee.Groups[1].Value }

$freeShipFrom = 2000000
$mFree = [regex]::Match($html, 'const\s+FREE_SHIPPING_FROM\s*=\s*(\d+)')
if ($mFree.Success) { $freeShipFrom = [int]$mFree.Groups[1].Value }

# 4. Tạo bảng tra cứu tên màu tiếng Việt
$colorNameById = @{}
foreach ($c in $colorsJs) {
    $colorNameById[[string]$c.id] = [string]$c.name
}

# 5. Chuẩn hóa danh mục sản phẩm
$normalizedProducts = @()
foreach ($p in $productsJs) {
    $isCare = ($p.PSObject.Properties["type"] -and $p.type -eq "care")
    $colorNames = @()
    if ($p.PSObject.Properties["colors"] -and $p.colors) {
        foreach ($cid in $p.colors) {
            if ($colorNameById.ContainsKey([string]$cid)) {
                $colorNames += $colorNameById[[string]$cid]
            } else {
                $colorNames += [string]$cid
            }
        }
    }

    $item = [ordered]@{
        id          = [string]$p.id
        name        = [string]$p.name
        type        = if ($isCare) { "care" } else { "wig" }
        category    = if ($p.PSObject.Properties["genderLabel"]) { [string]$p.genderLabel } else { "" }
        price       = [int]$p.price
        description = if ($p.PSObject.Properties["description"]) { [string]$p.description } else { "" }
        image       = if ($p.PSObject.Properties["image"]) { [string]$p.image } else { "" }
    }

    if ($isCare) {
        $item.careType     = if ($p.PSObject.Properties["careType"]) { [string]$p.careType } else { "" }
        $item.careSize     = if ($p.PSObject.Properties["careSize"]) { [string]$p.careSize } else { "" }
        $item.careUse      = if ($p.PSObject.Properties["careUse"]) { [string]$p.careUse } else { "" }
        $item.careSuitable = if ($p.PSObject.Properties["careSuitable"]) { [string]$p.careSuitable } else { "" }
    } else {
        $item.length      = if ($p.PSObject.Properties["length"]) { [string]$p.length } else { "" }
        $item.texture     = if ($p.PSObject.Properties["texture"]) { [string]$p.texture } else { "" }
        $item.material    = if ($p.PSObject.Properties["material"]) { [string]$p.material } else { "" }
        $item.colors      = $colorNames
        $item.accessories = if ($p.PSObject.Properties["accessories"] -and $p.accessories) { @($p.accessories) } else { @() }
    }

    $normalizedProducts += $item
}

# 6. Đọc FAQ trực tiếp từ HTML trang Thông tin
$faqList = @()
$faqMatches = [regex]::Matches($html, '<div class="faq-item">\s*<button class="faq-question"[^>]*>([\s\S]*?)<span class="faq-icon"[\s\S]*?<div class="faq-panel"[^>]*>\s*<p>([\s\S]*?)</p>')
foreach ($fm in $faqMatches) {
    $q = ([regex]::Replace($fm.Groups[1].Value, '<[^>]+>', '') -replace '\s+', ' ').Trim()
    $a = ([regex]::Replace($fm.Groups[2].Value, '<[^>]+>', '') -replace '\s+', ' ').Trim()
    if ($q -and $a) {
        $faqList += [ordered]@{
            question = $q
            answer   = $a
        }
    }
}

# 7. Ghép dữ liệu tri thức chuẩn
$knowledge = [ordered]@{
    generatedAt = (Get-Date).ToString("yyyy-MM-ddTHH:mm:ssK")
    source      = "index.html"
    brand       = [ordered]@{
        name        = "Tóc Mây"
        summary     = "Cửa hàng tóc giả và sản phẩm chăm sóc tóc dịu nhẹ, tự nhiên, bán online và giao hàng toàn quốc."
        audience    = "Hiện chỉ bán các mẫu tóc giả cho người lớn (Nữ và Nam), chưa bán các mẫu tóc cho trẻ em."
        routes      = [ordered]@{
            about  = "#/ve-tui-minh"
            menu   = "#/menu-toc"
            design = "#/tu-thiet-ke"
            tryon  = "#/thu-toc-ai"
            info   = "#/thong-tin"
        }
    }
    shipping    = [ordered]@{
        fee          = $shipFee
        freeFrom     = $freeShipFrom
        deliveryTime = "Giao hàng toàn quốc. Bộ có sẵn thường gửi trong 2–4 ngày làm việc; bộ thiết kế riêng cần thêm thời gian chỉnh kiểu và màu, shop sẽ báo cụ thể khi gọi xác nhận."
    }
    policies    = [ordered]@{
        priceNote    = "Giá hiển thị là giá tạm tính, shop sẽ gọi xác nhận lại qua điện thoại trước khi gửi."
        returnPolicy = "Bộ có sẵn được đổi trong 3 ngày nếu chưa sử dụng và còn nguyên bao bì. Bộ thiết kế riêng không áp dụng đổi trả, nhưng Tóc Mây luôn hỗ trợ chỉnh lại nếu có vấn đề về độ vừa."
        payment      = "Shop xác nhận đơn qua điện thoại; khách thanh toán khi nhận hàng (COD)."
    }
    contact     = [ordered]@{
        phone   = [string]$contactJs.phone
        email   = [string]$contactJs.email
        address = [string]$contactJs.address
        hours   = [string]$contactJs.hours
    }
    products    = $normalizedProducts
    design      = [ordered]@{
        basePrices  = $pricesJs.base
        lengths     = $pricesJs.length
        textures    = $pricesJs.texture
        colors      = @($colorsJs | ForEach-Object { [ordered]@{ id = $_.id; name = $_.name; price = [int]$_.price } })
        accessories = @($accessoriesJs | ForEach-Object { [ordered]@{ id = $_.id; name = $_.name; desc = $_.desc; price = [int]$_.price } })
        sizes       = @($sizesJs | ForEach-Object { [ordered]@{ id = $_.id; name = $_.name; desc = $_.desc; price = [int]$_.price } })
    }
    faq         = $faqList
}

$json = $knowledge | ConvertTo-Json -Depth 10
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($outPath, $json, $utf8NoBom)

Write-Output "Da sinh knowledge.json thanh cong: $($normalizedProducts.Count) san pham, $($faqList.Count) FAQ."
