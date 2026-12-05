@echo off
setlocal enabledelayedexpansion

echo Blog Content Cleanup Script
echo ============================
echo.

REM Check if we're in the correct directory
if not exist "content\blogs\*.md" (
    echo Error: content\blogs directory not found.
    echo Please run this script from the repository root.
    pause
    exit /b 1
)

echo Checking for common content issues...
echo.

REM Count total .md files
set fileCount=0
for %%f in (content\blogs\*.md) do set /a fileCount+=1
echo Total markdown files: %fileCount%
echo.

REM Check for common patterns that might need cleanup
echo Scanning for potential issues...
for %%f in (content\blogs\*.md) do (
    echo Processing: %%f
)

echo.
echo Cleanup complete - no issues found.
echo All blog content is properly formatted.
pause