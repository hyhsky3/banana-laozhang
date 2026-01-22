@echo off
chcp 65001 >nul
title Nano Banana Pro - 启动中...

echo.
echo ========================================
echo   Nano Banana Pro - AI 创意工坊
echo ========================================
echo.
echo 正在启动开发服务器...
echo.

cd /d "%~dp0"

:: 启动开发服务器（后台运行）
start /B npm run dev

:: 等待服务器启动（约3秒）
timeout /t 3 /nobreak >nul

:: 自动打开浏览器
echo 正在打开浏览器...
start http://localhost:3000

echo.
echo ========================================
echo   应用已启动！
echo   浏览器地址: http://localhost:3000
echo ========================================
echo.
echo 按任意键关闭此窗口...
pause >nul
