<#
.SYNOPSIS
    Otwiera katalog skilli w domyślnej przeglądarce.

.DESCRIPTION
    Przy pierwszym uruchomieniu pyta o ścieżkę do folderu skills-catalog i zapamiętuje ją
    w pliku .kek-skills-catalog-path w folderze użytkownika. Pyta ponownie, gdy folderu już tam nie ma.

.EXAMPLE
    kek-skills-catalog.ps1
    kek-skills-catalog.ps1 -ChangePath

.NOTES
    Treść katalogu jest w skills.json w folderze katalogu.
    Przeglądarka nie czyta JSON-a wprost z dysku, więc skrypt przepisuje go najpierw do data.js.
#>
param(
    # Zapytaj o ścieżkę jeszcze raz, nawet jeśli jest zapamiętana
    [switch] $ChangePath
)

$ErrorActionPreference = 'Stop'

$settingsPath = Join-Path $env:USERPROFILE '.kek-skills-catalog-path'

function Test-CatalogFolder([string] $Path) {
    return $Path -and (Test-Path -LiteralPath (Join-Path $Path 'index.html') -PathType Leaf)
}

function Read-CatalogFolder {
    Write-Host 'Podaj ścieżkę do folderu skills-catalog, np. C:\dev\dotfiles\skills\skills-catalog'

    while ($true) {
        # Ścieżka skopiowana z Eksploratora bywa w cudzysłowie
        $answer = "$(Read-Host 'Ścieżka (Enter = anuluj)')".Trim().Trim('"')
        if (-not $answer) { return $null }

        if (Test-CatalogFolder $answer) { return (Resolve-Path -LiteralPath $answer).ProviderPath }
        Write-Host "W tym folderze nie ma katalogu skilli (brak index.html): $answer" -ForegroundColor Yellow
    }
}

# --- znajdź folder katalogu ---
$folder = $null
if (-not $ChangePath -and (Test-Path -LiteralPath $settingsPath)) {
    $folder = [IO.File]::ReadAllText($settingsPath).Trim()
    if (-not (Test-CatalogFolder $folder)) {
        Write-Host "Nie ma już katalogu skilli w: $folder" -ForegroundColor Yellow
        $folder = $null
    }
}

if (-not $folder) {
    $folder = Read-CatalogFolder
    if (-not $folder) { exit 1 }
    [IO.File]::WriteAllText($settingsPath, $folder)
    Write-Host "Zapamiętano: $folder" -ForegroundColor Green
}

# --- przepisz skills.json do data.js ---
$jsonPath = Join-Path $folder 'skills.json'

if (-not (Test-Path -LiteralPath $jsonPath)) {
    Write-Host "Nie ma jeszcze pliku $jsonPath" -ForegroundColor Red
    Write-Host 'Poproś Claude''a: „Przeczytaj README.md w tym folderze i przygotuj skills.json z moich skilli”.'
    exit 1
}

$json = [IO.File]::ReadAllText($jsonPath)

try {
    $null = $json | ConvertFrom-Json
}
catch {
    Write-Host "Błąd w skills.json: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# WriteAllText zapisuje UTF-8 bez BOM
[IO.File]::WriteAllText((Join-Path $folder 'data.js'), "window.SKILLS_CATALOG = $json;`n")

Start-Process (Join-Path $folder 'index.html')
