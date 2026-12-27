$ErrorActionPreference = 'Stop'
$root = (Split-Path -Parent $MyInvocation.MyCommand.Path)
$port = 8806
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Pogne le mic ouvert sur http://localhost:$port/index.html"

function Get-AudioDirs {
  $paths = @((Join-Path $root 'audio'), 'C:\PogneAudio', (Join-Path $env:USERPROFILE 'Music\audio'))
  return @($paths | Where-Object { Test-Path -LiteralPath $_ -PathType Container })
}
function Get-Audios {
  $out = @()
  foreach ($dir in (Get-AudioDirs)) {
    Get-ChildItem -LiteralPath $dir -Recurse -File -ErrorAction SilentlyContinue |
      Where-Object { $_.Extension -match '^\.(mp3|wav|m4a|ogg|webm)$' } | ForEach-Object {
        $rel = $_.FullName.Substring($dir.Length).TrimStart('\','/') -replace '\\','/'
        $out += [ordered]@{ name=$_.Name; url='/audio/' + [Uri]::EscapeDataString($rel).Replace('%2F','/') }
      }
  }
  return @($out | Sort-Object name)
}
function Send-Bytes($ctx, [byte[]]$bytes, $type, $status=200) {
  $ctx.Response.StatusCode = $status
  $ctx.Response.ContentType = $type
  $ctx.Response.ContentLength64 = $bytes.Length
  $ctx.Response.OutputStream.Write($bytes,0,$bytes.Length)
  $ctx.Response.Close()
}
while ($listener.IsListening) {
  try { $ctx = $listener.GetContext() } catch { break }
  try {
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
    if ($path -eq '/api/audio') {
      $json = (Get-Audios | ConvertTo-Json -Compress -Depth 4)
      if (-not $json) { $json = '[]' }
      Send-Bytes $ctx ([Text.Encoding]::UTF8.GetBytes($json)) 'application/json; charset=utf-8'
      continue
    }
    if ($path.StartsWith('/audio/')) {
      $rel = $path.Substring(7).Replace('/','\')
      foreach ($dir in (Get-AudioDirs)) {
        $file = [IO.Path]::GetFullPath((Join-Path $dir $rel))
        $base = [IO.Path]::GetFullPath($dir).TrimEnd('\') + '\'
        if ($file.StartsWith($base,[StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $file -PathType Leaf)) {
          $mime = 'application/octet-stream'
          if ($file.ToLowerInvariant().EndsWith('.mp3')) { $mime = 'audio/mpeg' }
          elseif ($file.ToLowerInvariant().EndsWith('.wav')) { $mime = 'audio/wav' }
          elseif ($file.ToLowerInvariant().EndsWith('.m4a')) { $mime = 'audio/mp4' }
          Send-Bytes $ctx ([IO.File]::ReadAllBytes($file)) $mime
          continue 2
        }
      }
      Send-Bytes $ctx ([Text.Encoding]::UTF8.GetBytes('Audio introuvable')) 'text/plain' 404
      continue
    }
    $rel = $path.TrimStart('/').Replace('/','\'); if (-not $rel) { $rel='index.html' }
    $file = [IO.Path]::GetFullPath((Join-Path $root $rel))
    if (-not $file.StartsWith(([IO.Path]::GetFullPath($root).TrimEnd('\')+'\'),[StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $file -PathType Leaf)) {
      Send-Bytes $ctx ([Text.Encoding]::UTF8.GetBytes('Introuvable')) 'text/plain' 404; continue
    }
    $ext = [IO.Path]::GetExtension($file).ToLowerInvariant()
    $mime = @{'.html'='text/html; charset=utf-8';'.js'='text/javascript; charset=utf-8';'.css'='text/css; charset=utf-8';'.json'='application/json';'.png'='image/png';'.jpg'='image/jpeg';'.jpeg'='image/jpeg';'.svg'='image/svg+xml';'.mp3'='audio/mpeg'}[$ext]
    if (-not $mime) { $mime='application/octet-stream' }
    $ctx.Response.Headers.Add('Cache-Control','no-store')
    Send-Bytes $ctx ([IO.File]::ReadAllBytes($file)) $mime
  } catch { try { Send-Bytes $ctx ([Text.Encoding]::UTF8.GetBytes($_.Exception.Message)) 'text/plain' 500 } catch {} }
}
