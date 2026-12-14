# ==============================================================================
# dotfiles installer
# ==============================================================================

$ErrorActionPreference = "Stop"

function Write-Header {
    Write-Host ""
    Write-Host "  ██████╗  ██████╗ ████████╗███████╗██╗██╗     ███████╗███████╗" -ForegroundColor Cyan
    Write-Host "  ██╔══██╗██╔═══██╗╚══██╔══╝██╔════╝██║██║     ██╔════╝██╔════╝" -ForegroundColor Cyan
    Write-Host "  ██║  ██║██║   ██║   ██║   █████╗  ██║██║     █████╗  ███████╗" -ForegroundColor Cyan
    Write-Host "  ██║  ██║██║   ██║   ██║   ██╔══╝  ██║██║     ██╔══╝  ╚════██║" -ForegroundColor Cyan
    Write-Host "  ██████╔╝╚██████╔╝   ██║   ██║     ██║███████╗███████╗███████║" -ForegroundColor Cyan
    Write-Host "  ╚═════╝  ╚═════╝    ╚═╝   ╚═╝     ╚═╝╚══════╝╚══════╝╚══════╝" -ForegroundColor Cyan
    Write-Host ""
}

function Write-Step {
    param([string]$Message)
    Write-Host "  ▶ " -ForegroundColor DarkYellow -NoNewline
    Write-Host $Message -ForegroundColor White
}

function Write-Success {
    param([string]$Message)
    Write-Host "  ✔ " -ForegroundColor Green -NoNewline
    Write-Host $Message -ForegroundColor Green
}

function Write-Skip {
    param([string]$Message)
    Write-Host "  ~ " -ForegroundColor DarkGray -NoNewline
    Write-Host $Message -ForegroundColor DarkGray
}

function Write-Fail {
    param([string]$Message)
    Write-Host "  ✖ " -ForegroundColor Red -NoNewline
    Write-Host $Message -ForegroundColor Red
}

function Write-SectionHeader {
    param([string]$Title)
    Write-Host ""
    Write-Host "  ┌─ $Title " -ForegroundColor Magenta
    Write-Host ""
}

# ==============================================================================
# Git configuration
# ==============================================================================

function Get-SourceAliasLines {
    $sourceConfigPath = Join-Path $PSScriptRoot ".gitconfig"

    if (-not (Test-Path $sourceConfigPath)) {
        Write-Fail "Source .gitconfig not found at $sourceConfigPath"
        return $null
    }

    $inAliasSection = $false
    $aliasLines = @()

    foreach ($line in (Get-Content $sourceConfigPath)) {
        if ($line -match "^\[alias\]") {
            $inAliasSection = $true
            continue
        }
        if ($inAliasSection -and $line -match "^\[") {
            break
        }
        if ($inAliasSection -and $line.Trim() -ne "" -and $line -notmatch "^#") {
            $aliasLines += $line
        }
    }

    return $aliasLines
}

function Install-GitConfig {
    Write-SectionHeader "Git configuration"

    $gitconfigPath = Join-Path $env:USERPROFILE ".gitconfig"

    Write-Step "Reading aliases from dotfiles .gitconfig..."
    $aliasLines = Get-SourceAliasLines
    if ($null -eq $aliasLines -or $aliasLines.Count -eq 0) {
        Write-Fail "No aliases found in source .gitconfig — aborting."
        return
    }
    Write-Skip "Found $($aliasLines.Count) alias(es) in source."

    Write-Step "Checking for .gitconfig at $gitconfigPath ..."

    if (-not (Test-Path $gitconfigPath)) {
        Write-Step ".gitconfig not found — creating it with aliases..."
        try {
            $newContent = "[alias]`n" + ($aliasLines -join "`n")
            Set-Content -Path $gitconfigPath -Value $newContent -Encoding UTF8
            Write-Success ".gitconfig created with all $($aliasLines.Count) aliases."
        } catch {
            Write-Fail "Failed to create .gitconfig: $_"
        }
        return
    }

    Write-Skip ".gitconfig already exists."

    $existing = Get-Content $gitconfigPath -Raw

    $missingAliases = @()
    foreach ($line in $aliasLines) {
        $aliasName = $line.Trim().Split('=')[0].Trim()
        if ($existing -notmatch "\b$([regex]::Escape($aliasName))\s*=") {
            $missingAliases += $line
        } else {
            Write-Skip "  '$aliasName' already present."
        }
    }

    if ($missingAliases.Count -eq 0) {
        Write-Success "All aliases already present — nothing to do."
        return
    }

    Write-Step "Adding $($missingAliases.Count) missing alias(es)..."
    try {
        $toAppend = "`n[alias]`n" + ($missingAliases -join "`n")
        Add-Content -Path $gitconfigPath -Value $toAppend -Encoding UTF8
        foreach ($line in $missingAliases) {
            Write-Success "  + $($line.Trim())"
        }
    } catch {
        Write-Fail "Failed to update .gitconfig: $_"
    }
}

# ==============================================================================
# Run
# ==============================================================================

Write-Header
Install-GitConfig

Write-Host ""
Write-Host "  ─────────────────────────────────────────────────────────────" -ForegroundColor DarkGray
Write-Host "  Setup complete." -ForegroundColor Cyan
Write-Host ""
