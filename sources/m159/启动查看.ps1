param([ValidateRange(1024, 65525)][int]$Port = 8765)
$ErrorActionPreference = 'Stop'
$projectDirectory = $PSScriptRoot
$staticDirectory = Join-Path $projectDirectory 'dist'
$serverScript = Join-Path $projectDirectory 'scripts\server.py'

if (-not (Test-Path -LiteralPath (Join-Path $staticDirectory 'index.html'))) {
    throw 'The built viewer is missing. Run npm install and npm run build first.'
}

function Get-ViewerHealth([int]$CandidatePort) {
    try {
        $health = Invoke-RestMethod -Uri "http://127.0.0.1:$CandidatePort/__health" -TimeoutSec 1
        if ($health.app -eq 'forbidden-city-viewer' -and $health.root -eq $staticDirectory) {
            return $true
        }
    } catch {}
    return $false
}

function Test-LocalPort([int]$CandidatePort) {
    $client = [System.Net.Sockets.TcpClient]::new()
    try {
        $task = $client.ConnectAsync('127.0.0.1', $CandidatePort)
        return ($task.Wait(250) -and $client.Connected)
    } catch { return $false }
    finally { $client.Dispose() }
}

$selectedPort = $null
$reuseServer = $false
foreach ($candidatePort in $Port..($Port + 9)) {
    if (Get-ViewerHealth $candidatePort) {
        $selectedPort = $candidatePort
        $reuseServer = $true
        break
    }
}
if (-not $reuseServer) {
    foreach ($candidatePort in $Port..($Port + 9)) {
        if (-not (Test-LocalPort $candidatePort)) {
            $selectedPort = $candidatePort
            break
        }
    }
}
if ($null -eq $selectedPort) { throw 'No free local port found in the requested range.' }

if (-not $reuseServer) {
    $pythonCommand = Get-Command python -ErrorAction SilentlyContinue
    $pythonArguments = @()
    if ($null -eq $pythonCommand) {
        $pythonCommand = Get-Command py -ErrorAction SilentlyContinue
        $pythonArguments += '-3'
    }
    if ($null -eq $pythonCommand) { throw 'Python 3 is required to run the local viewer.' }
    $pythonArguments += @('"' + $serverScript + '"', '--port', [string]$selectedPort)
    $logDirectory = Join-Path $projectDirectory 'output'
    New-Item -ItemType Directory -Force -Path $logDirectory | Out-Null
    $serverProcess = Start-Process -FilePath $pythonCommand.Source -ArgumentList $pythonArguments -WorkingDirectory $projectDirectory -WindowStyle Hidden -RedirectStandardOutput (Join-Path $logDirectory 'server-stdout.log') -RedirectStandardError (Join-Path $logDirectory 'server-stderr.log') -PassThru
    $ready = $false
    foreach ($attempt in 1..30) {
        if (Get-ViewerHealth $selectedPort) { $ready = $true; break }
        if ($serverProcess.HasExited) { break }
        Start-Sleep -Milliseconds 200
    }
    if (-not $ready) { throw 'The local server did not start. See output/server-stderr.log.' }
    Write-Output "Local server process: $($serverProcess.Id)"
}

$viewerUrl = "http://127.0.0.1:$selectedPort/"
Write-Output "Opening $viewerUrl"
Start-Process $viewerUrl
