
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, Base
from app import models
from app.routes import auth, expense, income

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Personal Expense Tracker API",
    description="Manage your personal expenses and income securely",
    version="1.0.0"
)

# CORS settings
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://personal-expense-tracker-frontend-7the.onrender.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(expense.router)
app.include_router(income.router)


@app.get("/")
def home():
    return {
        "message": "Personal Expense Tracker API is running successfully!"
    }


@app.get("/database-status")
def database_status():
    return {
        "message": "Database tables created successfully!",
        "tables": list(Base.metadata.tables.keys())
    }
