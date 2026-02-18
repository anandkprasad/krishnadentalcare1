$repoNameInput = Read-Host "Enter repository name"
$repoName = $repoNameInput.ToLower().Replace(" ", "-")

if (!(Test-Path ".git")) {
    Write-Host "Initializing git..."
    git init
    git branch -M main
}

git add .
git commit -m "Deploying site" 2>$null

Write-Host "Creating GitHub repo and pushing..."
gh repo create $repoName --public --source=. --remote=origin --push

Start-Sleep -Seconds 2

Write-Host "Creating gh-pages branch..."
git checkout -b gh-pages
git push origin gh-pages

# Switch back to main
git checkout main

$username = gh api user --jq .login
$liveUrl = "https://$username.github.io/$repoName/"

Write-Host ""
Write-Host "Deployment Complete!"
Write-Host "GitHub Pages will activate automatically."
Write-Host "Live URL (may take 30-60 seconds first time):"
Write-Host $liveUrl
Write-Host ""

Start-Sleep -Seconds 5
Start-Process $liveUrl
