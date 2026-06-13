Add-Type -AssemblyName System.Net.Http

$port = if ($env:PORT) { $env:PORT } else { "7823" }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Serving at http://localhost:$port/"

while ($listener.IsListening) {
    try { $ctx = $listener.GetContext() } catch { continue }

    $req = $ctx.Request
    $res = $ctx.Response

    $localPath = $req.Url.LocalPath.TrimStart('/')
    if ([string]::IsNullOrEmpty($localPath)) { $localPath = 'tablas_micros.html' }
    $fullPath = Join-Path "C:\Users\KEJUN\pokermagia" $localPath

    try {
        if (Test-Path $fullPath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($fullPath)
            $res.StatusCode = 200
            $res.ContentType = switch -Wildcard ($fullPath) {
                '*.html' { 'text/html; charset=utf-8' }
                '*.css'  { 'text/css' }
                '*.js'   { 'application/javascript' }
                default  { 'application/octet-stream' }
            }
            $res.ContentLength64 = $bytes.LongLength
            if ($req.HttpMethod -ne 'HEAD') {
                $res.OutputStream.Write($bytes, 0, $bytes.Length)
            }
        } else {
            $msg = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $res.StatusCode = 404
            $res.ContentType = 'text/plain'
            $res.ContentLength64 = $msg.LongLength
            if ($req.HttpMethod -ne 'HEAD') {
                $res.OutputStream.Write($msg, 0, $msg.Length)
            }
        }
    } catch { Write-Host "Serve error: $_" }
    finally { try { $res.OutputStream.Close() } catch {} }
}
