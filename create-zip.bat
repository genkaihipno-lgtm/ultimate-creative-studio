@echo off
echo ========================================
echo  Criando ZIP do Ultimate Creative Studio
echo ========================================
echo.

REM Verificar se o PowerShell esta disponivel
where powershell >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERRO] PowerShell nao encontrado!
    echo Tente usar o script create-zip.sh no Git Bash
    pause
    exit /b 1
)

echo [1/3] Removendo arquivos temporarios...
if exist dist rmdir /s /q dist
if exist node_modules\.cache rmdir /s /q node_modules\.cache

echo [2/3] Criando arquivo ZIP...
powershell -Command "& { $source = Get-Location; $destination = Join-Path $source 'ultimate-creative-studio.zip'; if (Test-Path $destination) { Remove-Item $destination }; $tempFolder = Join-Path $env:TEMP 'ultimate-creative-studio-temp'; if (Test-Path $tempFolder) { Remove-Item $tempFolder -Recurse -Force }; New-Item -ItemType Directory -Path $tempFolder | Out-Null; $exclude = @('node_modules', 'dist', '.git', '*.zip', '.DS_Store', 'Thumbs.db'); Get-ChildItem -Path $source -Recurse | Where-Object { $item = $_; $skip = $false; foreach ($ex in $exclude) { if ($item.FullName -like "*\$ex\*" -or $item.FullName -like "*\$ex" -or $item.Name -like $ex) { $skip = $true; break } }; -not $skip } | ForEach-Object { $relativePath = $_.FullName.Substring($source.Path.Length + 1); $destPath = Join-Path $tempFolder $relativePath; if ($_.PSIsContainer) { New-Item -ItemType Directory -Path $destPath -Force | Out-Null } else { $destDir = Split-Path $destPath -Parent; if (-not (Test-Path $destDir)) { New-Item -ItemType Directory -Path $destDir -Force | Out-Null }; Copy-Item $_.FullName $destPath } }; Compress-Archive -Path (Join-Path $tempFolder '*') -DestinationPath $destination -Force; Remove-Item $tempFolder -Recurse -Force; Write-Host '' }"

echo [3/3] Verificando arquivo...
if exist "ultimate-creative-studio.zip" (
    echo.
    echo ========================================
    echo  SUCESSO!
    echo ========================================
    echo.
    echo  Arquivo criado: ultimate-creative-studio.zip
    echo.
    echo  Proximos passos:
    echo  1. Acesse github.com/new
    echo  2. Crie o repositorio "ultimate-creative-studio"
    echo  3. Clique em "uploading an existing file"
    echo  4. Arraste o arquivo ZIP
    echo  5. Clique em "Commit changes"
    echo.
    echo  O GitHub vai extrair o ZIP automaticamente!
    echo ========================================
) else (
    echo [ERRO] Falha ao criar o arquivo ZIP
)

pause
