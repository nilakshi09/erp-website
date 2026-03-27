$base = "c:\Users\nilak\OneDrive\Desktop\erp3\ERP"
$checks = @(
  "$base\backend\index.js",
  "$base\backend\src\config\db.js",
  "$base\backend\src\controller\authController.js",
  "$base\backend\src\controller\assignmentController.js",
  "$base\backend\src\middlewares\auth.js",
  "$base\backend\src\middlewares\authMiddleware.js",
  "$base\backend\src\middlewares\errorHandler.js",
  "$base\backend\src\models\User.js",
  "$base\backend\src\models\Student.js",
  "$base\backend\src\routes\authRoutes.js",
  "$base\backend\src\routes\assignments.js",
  "$base\backend\vercel.json",
  "$base\backend\update_roles.js",
  "$base\frontend\src\App.jsx",
  "$base\frontend\src\main.jsx",
  "$base\frontend\src\pages\Auth\Login.jsx",
  "$base\frontend\src\pages\Dashboard\StudentDashboard.jsx",
  "$base\frontend\src\components\layout\Sidebar.jsx",
  "$base\frontend\vite.config.js",
  "$base\frontend\tailwind.config.js"
)
$all_ok = $true
foreach ($f in $checks) {
  if (Test-Path $f) { Write-Host "OK: $f" } else { Write-Host "MISSING: $f"; $all_ok = $false }
}
if ($all_ok) { Write-Host "`nALL CHECKS PASSED" } else { Write-Host "`nSOME FILES MISSING" }

# Cleanup temp scripts
Remove-Item "$base\restructure_backend.ps1" -Force -ErrorAction SilentlyContinue
Remove-Item "$base\restructure_frontend.ps1" -Force -ErrorAction SilentlyContinue
Write-Host "Temp scripts cleaned up"
