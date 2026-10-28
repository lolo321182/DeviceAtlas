@echo off
setlocal
set "ATLAS_DIR=%~dp0"
py -3 "%ATLAS_DIR%prepare_gradle_wrapper.py"
if errorlevel 1 exit /b 1
if defined JAVA_HOME (set "ATLAS_JAVA=%JAVA_HOME%\bin\java.exe") else (set "ATLAS_JAVA=java")
"%ATLAS_JAVA%" -classpath "%ATLAS_DIR%gradle\wrapper\gradle-wrapper.jar" org.gradle.wrapper.GradleWrapperMain %*
exit /b %ERRORLEVEL%
