param(
    [string]$Title = '任务完成',
    [string]$Body = '',
    [string]$Source = 'codex',
    [string]$Cwd = (Get-Location).Path,
    [string]$Project = '',
    [string]$TargetChannel = '',
    [string]$TargetChat = ''
)

$notifyScript = Join-Path $env:USERPROFILE '.codex\skills\claude-to-im\dist\notify.mjs'

if (-not (Test-Path $notifyScript)) {
    throw "notify.mjs not found at $notifyScript"
}

if ([string]::IsNullOrWhiteSpace($Project)) {
    try {
        $Project = Split-Path -Path $Cwd -Leaf
    } catch {
        $Project = ''
    }
}

$args = @(
    $notifyScript,
    '--title', $Title,
    '--source', $Source,
    '--cwd', $Cwd
)

if (-not [string]::IsNullOrWhiteSpace($Body)) {
    $args += @('--body', $Body)
}

if (-not [string]::IsNullOrWhiteSpace($Project)) {
    $args += @('--project', $Project)
}

if (-not [string]::IsNullOrWhiteSpace($TargetChannel) -and -not [string]::IsNullOrWhiteSpace($TargetChat)) {
    $args += @('--target-channel', $TargetChannel, '--target-chat', $TargetChat)
}

& node @args

if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}
