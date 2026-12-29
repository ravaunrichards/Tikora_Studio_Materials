:: Get the date time for new zip file name
call "%~dp0CheckAdmin.cmd"
@echo off
echo.
echo.
echo Archiving Cloud Client Services Logs
for /F "usebackq tokens=1,2 delims==" %%i in (`wmic os get LocalDateTime /VALUE 2^>NUL`) do if '.%%i.'=='.LocalDateTime.' set ldt=%%j
set ldt=%ldt:~0,14%%ldt:~15,3%
set zfile=%HOMEDRIVE%%HOMEPATH%\Desktop\RecentAvidLogs_%ldt%.zip
@echo on
:: Include dated log files modified today
:: ForFiles has some pretty interesting rules about double quotes...
forfiles /p %ProgramData%\Avid /s /m *.log* /d +0 /c "cmd /s /c """"""%~dp0..\bin\zip.exe""" -j """%zfile%""" @path"""" 2> nul
forfiles /p "%HOMEDRIVE%%HOMEPATH%\AppData\Local\Avid\Logs" /s /d +0 /c "cmd /s /c """"""%~dp0..\bin\zip.exe""" -j """%zfile%""" @path"""" 2> nul
@echo off
echo.
echo.
echo Logs archived to %zfile%
pause
