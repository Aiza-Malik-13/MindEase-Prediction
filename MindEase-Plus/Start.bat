@echo off
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
 py -3.12 -m venv .venv || python -m venv .venv || goto failed
)
if not exist ".venv\ready" (
 .venv\Scripts\python.exe -m pip install -r requirements.txt || goto failed
 echo ok > .venv\ready
)
echo Open http://127.0.0.1:5050 after the server starts.
.venv\Scripts\python.exe app.py
:failed
pause
