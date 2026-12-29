@echo off
goto check_Permissions

:check_Permissions
    echo Administrative permissions required. Detecting permissions...

    net session >nul 2>&1
    if %errorLevel% == 0 (
        echo Success: Administrative permissions confirmed.
	goto :eof 
    ) else (
        echo Failure: Current permissions inadequate. Right click the script and select "Run As Administrator"
	pause >nul
    )

exit
