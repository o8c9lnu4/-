Write-Host "Starting Heart Website..." -ForegroundColor Green
Write-Host ""

Write-Host "Opening index.html in default browser..." -ForegroundColor Yellow
Start-Process "index.html"

Write-Host ""
Write-Host "Website should open in your browser now!" -ForegroundColor Green
Write-Host ""
Write-Host "If it doesn't work, try:" -ForegroundColor Cyan
Write-Host "1. Double-click index.html directly" -ForegroundColor White
Write-Host "2. Right-click index.html -> Open with -> Choose browser" -ForegroundColor White
Write-Host ""

Read-Host "Press Enter to continue" 