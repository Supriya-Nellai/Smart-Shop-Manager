
from fastapi import FastAPI
from database import test_connection

app = FastAPI(title="Smart Shop Manager API")

@app.get("/")
def home():
    return {"message": "Smart Shop Manager Backend is running"}

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/db-health")
def database_health():
    try:
        result = test_connection()
        return {
            "database": "connected",
            "test_result": result
        }
    except Exception as e:
        return {
            "database": "connection failed",
            "error": str(e)
        }
