@echo off
echo Starting ML Service using tensorflow_env...
"c:\College Work\Semester 2\Lab Work\Machine Learning\tensorflow_env\Scripts\python.exe" -m uvicorn main:app --reload --port 8000
pause
