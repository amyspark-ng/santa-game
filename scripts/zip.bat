@echo off
del /q build.zip
call npm run build
cd dist
7z a ..\build.zip *
exit