# Sinh bo anh AI cho muc Tu thiet ke (FLUX.1-schnell tren HF Space).
# Chi sinh anh con thieu trong images/design/ (bo qua file da co, dung luong >= 1500 bytes).
# Can token HF_TOKEN trong .env o thu muc goc (loai Read la du).
# Cach dung:  powershell -ExecutionPolicy Bypass -File scripts/gen-design-images.ps1
#   -Rounds 30 -Delay 45   (mac dinh)
param(
  [int]$Rounds = 30,
  [int]$Delay = 45
)

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path $PSScriptRoot -Parent
$root = Join-Path $repoRoot "images\design"
$envFile = Join-Path $repoRoot ".env"
$space = "https://black-forest-labs-flux-1-schnell.hf.space"

if (-not (Test-Path $root)) { New-Item -ItemType Directory -Force -Path $root | Out-Null }
if (-not (Test-Path $envFile)) { throw "Khong thay file .env (can HF_TOKEN)" }
$token = ((Get-Content $envFile | Where-Object { $_ -match '^HF_TOKEN=' }) -replace '^HF_TOKEN=','').Trim()
if (-not $token) { throw "HF_TOKEN rong trong .env" }

$styleV = ", soft editorial hair-salon lookbook photography, warm cream seamless studio backdrop, diffused window light, gentle film grain, muted rose and beige palette, elegant understated mood, photorealistic, vertical 3:4 composition, no text, no logo, no watermark"
$styleS = ", soft editorial product photography, warm cream linen background, diffused window light, gentle film grain, muted rose and beige palette, elegant understated mood, photorealistic, square 1:1 composition, generous negative space, no text, no logo, no watermark"

$jobs = @(
  @{ name = "gender-female"; w = 768; h = 1024; seed = 101; prompt = "Half-body portrait of a Vietnamese woman in her late twenties, soft natural makeup, wearing a premium long wavy chestnut-brown wig with curtain bangs, off-white linen top, calm confident gaze toward the camera" + $styleV },
  @{ name = "gender-male"; w = 768; h = 1024; seed = 102; prompt = "Half-body portrait of a Vietnamese man in his late twenties, wearing a premium short textured black wig with a neat side part, off-white linen shirt, calm confident gaze toward the camera" + $styleV },

  @{ name = "length-f-short"; w = 768; h = 1024; seed = 201; prompt = "Half-body portrait of a Vietnamese woman in her late twenties wearing a chin-length smooth chestnut-brown bob wig with a soft fringe, off-white linen top, calm expression" + $styleV },
  @{ name = "length-f-medium"; w = 768; h = 1024; seed = 202; prompt = "Half-body portrait of a Vietnamese woman in her late twenties wearing a shoulder-length wavy chestnut-brown wig, off-white linen top, calm expression" + $styleV },
  @{ name = "length-f-long"; w = 768; h = 1024; seed = 203; prompt = "Half-body portrait of a Vietnamese woman in her late twenties wearing a very long wavy chestnut-brown wig cascading past the shoulders, off-white linen top, calm expression" + $styleV },
  @{ name = "length-f-thin"; w = 768; h = 1024; seed = 204; prompt = "Half-body portrait of a Vietnamese woman in her late twenties wearing a very short cropped thin-hair wig with a natural hairline, close to the scalp, off-white linen top, calm expression" + $styleV },

  @{ name = "length-m-short"; w = 768; h = 1024; seed = 211; prompt = "Half-body portrait of a Vietnamese man in his late twenties wearing a short textured black wig with a neat taper cut, off-white linen shirt, calm expression" + $styleV },
  @{ name = "length-m-medium"; w = 768; h = 1024; seed = 212; prompt = "Half-body portrait of a Vietnamese man in his late twenties wearing a medium-length black wig with soft brushed-back waves, off-white linen shirt, calm expression" + $styleV },
  @{ name = "length-m-long"; w = 768; h = 1024; seed = 213; prompt = "Half-body portrait of a Vietnamese man in his late twenties wearing a shoulder-length black wig with a natural flow, off-white linen shirt, calm expression" + $styleV },
  @{ name = "length-m-thin"; w = 768; h = 1024; seed = 214; prompt = "Half-body portrait of a Vietnamese man in his late twenties wearing a very short thin-hair system with a natural hairline, buzzed close to the scalp, off-white linen shirt, calm expression" + $styleV },

  @{ name = "texture-straight"; w = 768; h = 1024; seed = 301; prompt = "Head-and-shoulders portrait of a Vietnamese woman in her late twenties with sleek straight glossy chestnut-brown hair, off-white linen top, serene expression" + $styleV },
  @{ name = "texture-wavy"; w = 768; h = 1024; seed = 302; prompt = "Head-and-shoulders portrait of a Vietnamese woman in her late twenties with soft loose beach waves in chestnut-brown hair, off-white linen top, serene expression" + $styleV },
  @{ name = "texture-curly"; w = 768; h = 1024; seed = 303; prompt = "Head-and-shoulders portrait of a Vietnamese woman in her late twenties with defined springy curls in chestnut-brown hair, off-white linen top, serene expression" + $styleV },
  @{ name = "texture-wave"; w = 768; h = 1024; seed = 304; prompt = "Head-and-shoulders portrait of a Vietnamese woman in her late twenties with large glamorous Hollywood waves in chestnut-brown hair, off-white linen top, serene expression" + $styleV },

  @{ name = "color-black"; w = 768; h = 768; seed = 401; prompt = "Back view close-up of glossy shoulder-length natural jet black hair, soft studio light, elegant hair lookbook detail shot" + $styleS },
  @{ name = "color-brownDark"; w = 768; h = 768; seed = 402; prompt = "Back view close-up of glossy shoulder-length deep dark brown hair, soft studio light, elegant hair lookbook detail shot" + $styleS },
  @{ name = "color-chestnut"; w = 768; h = 768; seed = 403; prompt = "Back view close-up of glossy shoulder-length chestnut brown hair, soft studio light, elegant hair lookbook detail shot" + $styleS },
  @{ name = "color-honey"; w = 768; h = 768; seed = 404; prompt = "Back view close-up of glossy shoulder-length honey blonde hair, soft studio light, elegant hair lookbook detail shot" + $styleS },
  @{ name = "color-silver"; w = 768; h = 768; seed = 405; prompt = "Back view close-up of glossy shoulder-length smoky silver grey hair, soft studio light, elegant hair lookbook detail shot" + $styleS },
  @{ name = "color-wine"; w = 768; h = 768; seed = 406; prompt = "Back view close-up of glossy shoulder-length wine red hair, soft studio light, elegant hair lookbook detail shot" + $styleS },
  @{ name = "color-roseAsh"; w = 768; h = 768; seed = 407; prompt = "Back view close-up of glossy shoulder-length dusty rose ash pink hair, soft studio light, elegant hair lookbook detail shot" + $styleS },
  @{ name = "color-plumBrown"; w = 768; h = 768; seed = 408; prompt = "Back view close-up of glossy shoulder-length plum brown hair with a violet tint, soft studio light, elegant hair lookbook detail shot" + $styleS },

  @{ name = "acc-pearl"; w = 768; h = 768; seed = 501; prompt = "A delicate pearl hair clip resting on folded warm cream linen, a few blush rose petals nearby, minimal overhead flat lay" + $styleS },
  @{ name = "acc-flower"; w = 768; h = 768; seed = 502; prompt = "A small handmade blush pink fabric flower hair clip on folded warm cream linen, minimal overhead flat lay" + $styleS },
  @{ name = "acc-headband"; w = 768; h = 768; seed = 503; prompt = "A dusty rose silk headband arranged in a soft curve on warm cream linen, minimal overhead flat lay" + $styleS },
  @{ name = "acc-turban"; w = 768; h = 768; seed = 504; prompt = "A soft cream jersey turban head wrap neatly folded on warm cream linen, minimal overhead flat lay" + $styleS },

  @{ name = "size-guide"; w = 768; h = 1024; seed = 601; prompt = "A smooth cream mannequin head with a soft measuring tape wrapped around the forehead, warm studio light, minimal beauty studio still life, elegant and calm" + $styleV },

  @{ name = "scene-review"; w = 768; h = 768; seed = 701; prompt = "Overhead designer desk flat lay: chestnut honey and black hair swatches, a pearl hair clip, a fabric flower, a soft measuring tape, a linen notebook and dried rose petals on warm cream paper" + $styleS },
  @{ name = "scene-payment"; w = 768; h = 768; seed = 702; prompt = "An elegant cream gift box with tissue paper and a dusty rose silk ribbon, a folded silk scarf and a single blush rose beside it on a warm beige studio surface" + $styleS },
  @{ name = "scene-done"; w = 768; h = 768; seed = 703; prompt = "Dried blush roses, eucalyptus sprigs and a flowing dusty rose silk ribbon arranged on warm cream linen, soft afternoon light, delicate shadows, minimal still life" + $styleS }
)

function Test-Done($job) {
  $p = Join-Path $root ($job.name + ".webp")
  return (Test-Path $p) -and ((Get-Item $p).Length -ge 1500)
}

function Invoke-One($job) {
  $payload = @{ data = @($job.prompt, [int]$job.seed, $false, [int]$job.w, [int]$job.h, 4) } | ConvertTo-Json -Depth 6 -Compress
  $tmp = Join-Path $env:TEMP ("gen-" + $job.name + "-" + [guid]::NewGuid().ToString("N") + ".json")
  [System.IO.File]::WriteAllText($tmp, $payload, (New-Object System.Text.UTF8Encoding($false)))
  $auth = @("-H", "Authorization: Bearer $token")
  try {
    $postArgs = @("-s", "-X", "POST", "$space/gradio_api/call/infer", "-H", "Content-Type: application/json") + $auth + @("--data-binary", "@$tmp", "--max-time", "120")
    $post = (& curl.exe @postArgs) -join "`n"
    if ($post -notmatch '"event_id"\s*:\s*"([^"]+)"') { throw "no event_id: $post" }
    $eid = $matches[1]
    $getArgs = @("-s", "$space/gradio_api/call/infer/$eid", "--max-time", "600") + $auth
    $sse = (& curl.exe @getArgs) -join "`n"
    if ($sse -match 'event:\s*error') { throw "space error" }
    if ($sse -notmatch '"url"\s*:\s*"([^"]+)"') { throw "no image url" }
    $url = $matches[1] -replace '\\/', '/'
    if ($url -match '^/') { $url = $space + $url }
    $out = Join-Path $root ($job.name + ".webp")
    $dlArgs = @("-s", "-L", "$url", "-o", "$out", "--max-time", "300") + $auth
    & curl.exe @dlArgs
    if (-not (Test-Path $out)) { throw "download failed" }
    $len = (Get-Item $out).Length
    if ($len -lt 1500) { throw "file too small ($len bytes)" }
    return "OK $($job.name) $len bytes"
  }
  finally {
    if (Test-Path $tmp) { Remove-Item $tmp -Force }
  }
}

for ($round = 1; $round -le $Rounds; $round++) {
  $missing = $jobs | Where-Object { -not (Test-Done $_) }
  if ($missing.Count -eq 0) { "ALL DONE ($($jobs.Count) images)" ; break }
  "--- round $round : $($missing.Count) missing ---"

  $progress = $false
  foreach ($job in $missing) {
    try {
      Invoke-One $job
      $progress = $true
    }
    catch {
      "FAIL $($job.name) :: $($_.Exception.Message)"
    }
  }

  if (-not $progress -and $round -lt $Rounds) {
    "--- no progress, waiting $Delay s ---"
    Start-Sleep -Seconds $Delay
  }
}

$doneCount = ($jobs | Where-Object { Test-Done $_ }).Count
"=== DONE: $doneCount/$($jobs.Count) images in $root ==="
