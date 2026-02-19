# Push Netflix project to https://github.com/chinmaya2630/Netflixchin.git
# Run in PowerShell from the project folder: .\push-to-github.ps1

$ErrorActionPreference = "Stop"
$repoUrl = "https://github.com/chinmaya2630/Netflixchin.git"

Write-Host "Checking Git..." -ForegroundColor Cyan
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git is not installed or not in PATH. Install from https://git-scm.com/download/win" -ForegroundColor Red
    exit 1
}

Write-Host "Initializing repository..." -ForegroundColor Cyan
if (-not (Test-Path .git)) { git init }

Write-Host "Setting remote origin..." -ForegroundColor Cyan
$remote = git remote get-url origin 2>$null
if ($remote) {
    git remote set-url origin $repoUrl
} else {
    git remote add origin $repoUrl
}

Write-Host "Staging files..." -ForegroundColor Cyan
git add .

Write-Host "Committing..." -ForegroundColor Cyan
git commit -m "Initial commit: Netflix-style movie app with React, Vite, Tailwind, Auth Context" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Nothing to commit or commit failed. Continuing..." -ForegroundColor Yellow
}

Write-Host "Pushing to main..." -ForegroundColor Cyan
git branch -M main
git push -u origin main

Write-Host "Done! Check: https://github.com/chinmaya2630/Netflixchin" -ForegroundColor Green
