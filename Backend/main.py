from fastapi import FastAPI
from database import test_connection, SessionLocal
from sqlalchemy import text
from fastapi import Depends
from fastapi.middleware.cors import CORSMiddleware
from auth import get_current_user
from sqlalchemy import text

app = FastAPI(title="Smart Shop Manager API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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

@app.get("/api/me")
async def get_me(user: dict = Depends(get_current_user)):
    return {
        "message": "Authentication successful",
        "user_id": user["id"],
        "email": user.get("email")
    }

@app.get("/api/profile-status")
async def profile_status(user: dict = Depends(get_current_user)):
    user_id = user["id"]

    db = SessionLocal()

    try:
        profile = db.execute(
            text("""
                SELECT full_name, email
                FROM public.profiles
                WHERE id = :user_id
            """),
            {"user_id": user_id}
        ).fetchone()

        if not profile:
            return {"profile_exists": False, "complete": False}

        return {
            "profile_exists": True,
            "complete": bool(profile.full_name and profile.email)
        }

    finally:
        db.close()