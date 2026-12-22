# Start a safe local preview server for the IKRAM BIM Library.
# Run from the repository root: .\Start-LocalSite.ps1

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath $PSScriptRoot).Path
$port = 8000

$existing = Get-Job -Name 'IKRAM-BIM-Library-Server' -ErrorAction SilentlyContinue
if ($existing) {
    $existing | Where-Object State -eq 'Running' | Stop-Job
    $existing | Remove-Job -Force
}

$probe = [System.Net.Sockets.TcpClient]::new()
try {
    $probe.Connect('127.0.0.1', $port)
    throw "Port $port is already in use. Close the old local server before starting this one."
}
catch [System.Net.Sockets.SocketException] {
    # Expected: no listener is currently using the port.
}
finally {
    $probe.Dispose()
}

$job = Start-Job -Name 'IKRAM-BIM-Library-Server' -ArgumentList $root, $port -ScriptBlock {
    param($siteRoot, $listenPort)

    $listener = [System.Net.HttpListener]::new()
    $listener.Prefixes.Add("http://localhost:$listenPort/")
    $listener.Start()

    $rootFull = [System.IO.Path]::GetFullPath($siteRoot).TrimEnd('\') + '\'
    $mime = @{
        '.html' = 'text/html; charset=utf-8'
        '.htm'  = 'text/html; charset=utf-8'
        '.css'  = 'text/css; charset=utf-8'
        '.js'   = 'application/javascript; charset=utf-8'
        '.json' = 'application/json; charset=utf-8'
        '.glb'  = 'model/gltf-binary'
        '.gltf' = 'model/gltf+json'
        '.bin'  = 'application/octet-stream'
        '.svg'  = 'image/svg+xml'
        '.png'  = 'image/png'
        '.jpg'  = 'image/jpeg'
        '.jpeg' = 'image/jpeg'
        '.webp' = 'image/webp'
        '.ico'  = 'image/x-icon'
        '.woff' = 'font/woff'
        '.woff2'= 'font/woff2'
    }

    try {
        while ($listener.IsListening) {
            $context = $listener.GetContext()
            try {
                $relative = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart('/'))
                if ([string]::IsNullOrWhiteSpace($relative)) { $relative = 'index.html' }

                $relative = $relative.Replace('/', [System.IO.Path]::DirectorySeparatorChar)
                $candidate = [System.IO.Path]::GetFullPath((Join-Path $siteRoot $relative))

                if (-not $candidate.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase) -and
                    $candidate -ne (Join-Path $siteRoot 'index.html')) {
                    $context.Response.StatusCode = 403
                }
                else {
                    if (Test-Path -LiteralPath $candidate -PathType Container) {
                        $candidate = Join-Path $candidate 'index.html'
                    }

                    if (Test-Path -LiteralPath $candidate -PathType Leaf) {
                        $bytes = [System.IO.File]::ReadAllBytes($candidate)
                        $extension = [System.IO.Path]::GetExtension($candidate).ToLowerInvariant()
                        if ($mime.ContainsKey($extension)) {
                            $context.Response.ContentType = $mime[$extension]
                        }
                        $context.Response.Headers['Cache-Control'] = 'no-cache'
                        $context.Response.ContentLength64 = $bytes.Length
                        $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
                    }
                    else {
                        $context.Response.StatusCode = 404
                        $message = [System.Text.Encoding]::UTF8.GetBytes('404 - File not found')
                        $context.Response.OutputStream.Write($message, 0, $message.Length)
                    }
                }
            }
            catch {
                $context.Response.StatusCode = 500
            }
            finally {
                $context.Response.Close()
            }
        }
    }
    finally {
        $listener.Stop()
        $listener.Close()
    }
}

Start-Sleep -Milliseconds 700
if ($job.State -ne 'Running') {
    Receive-Job -Job $job
    throw 'The local preview server did not start.'
}

Write-Host "IKRAM BIM Library server is running at http://localhost:$port/" -ForegroundColor Green
Write-Host "Category folders automatically open their index.html files." -ForegroundColor Cyan
Write-Host "Server job: $($job.Id). To stop it later: Stop-Job -Name 'IKRAM-BIM-Library-Server'; Remove-Job -Name 'IKRAM-BIM-Library-Server'"
Start-Process 'http://localhost:8000/'
