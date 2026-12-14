# Publicador diario silencioso da Familia ao Cubo (Task Scheduler)
$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$QueuePath = Join-Path $ScriptDir "publish-queue.json"
$LogPath = Join-Path $ScriptDir "daily-publish.log"

function Write-Log {
  param([string]$Message)
  $stamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
  Add-Content -Path $LogPath -Value "[$stamp] $Message" -Encoding UTF8
}

if (-not (Test-Path $QueuePath)) {
  Write-Log "ERRO: publish-queue.json nao encontrado em $QueuePath"
  exit 1
}

$today = Get-Date -Format "yyyy-MM-dd"
$queue = Get-Content -Path $QueuePath -Raw -Encoding UTF8 | ConvertFrom-Json
$changed = $false

foreach ($item in $queue) {
  if ($item.published -eq $true) { continue }
  if ($item.date -gt $today) { continue }

  Write-Log "Processando $($item.repo) ($($item.localPath)) agendado para $($item.date)..."

  if (-not (Test-Path $item.localPath)) {
    Write-Log "ERRO: pasta nao encontrada: $($item.localPath)"
    continue
  }

  Push-Location $item.localPath
  try {
    if (-not (Test-Path ".git")) {
      git init -b main | Out-Null
    }
    git add -A
    git diff --cached --quiet
    if ($LASTEXITCODE -ne 0) {
      git commit -m "feat: release $($item.tag)" | Out-Null
    }

    $null = gh repo view $item.repo 2>$null
    if ($LASTEXITCODE -ne 0) {
      gh repo create $item.repo --public --source . --remote origin --push --description $item.description | Out-Null
    } else {
      $hasOrigin = git remote | Select-String -Pattern "^origin$"
      if (-not $hasOrigin) {
        git remote add origin "https://github.com/$($item.repo).git"
      }
      git push -u origin main | Out-Null
    }

    if ($item.tag) {
      $tagExists = git tag -l $item.tag
      if (-not $tagExists) {
        git tag $item.tag
      }
      git push origin $item.tag | Out-Null
    }

    $item.published = $true
    $changed = $true
    Write-Log "SUCESSO: $($item.repo) publicado (main + tag $($item.tag))."
  } catch {
    Write-Log "FALHA em $($item.repo): $($_.Exception.Message)"
  } finally {
    Pop-Location
  }
}

if ($changed) {
  $queue | ConvertTo-Json -Depth 4 | Set-Content -Path $QueuePath -Encoding UTF8
  Write-Log "publish-queue.json atualizado."
} else {
  Write-Log "Nenhuma publicacao pendente para $today."
}
