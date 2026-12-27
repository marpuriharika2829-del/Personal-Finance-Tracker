from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import date


# User schemas
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr

    model_config = {"from_attributes": True}


# Expense schemas
class ExpenseCreate(BaseModel):
    title: str
    amount: float
    category: str
    expense_date: date
    description: Optional[str] = None


class ExpenseResponse(BaseModel):
    id: int
    title: str
    amount: float
    category: str
    expense_date: date
    description: Optional[str] = None
    user_id: int

    model_config = {"from_attributes": True}


# Income schemas
class IncomeCreate(BaseModel):
    title: str
    amount: float
    source: str
    income_date: date
    description: Optional[str] = None


class IncomeResponse(BaseModel):
    id: int
    title: str
    amount: float
    source: str
    income_date: date
    description: Optional[str] = None
    user_id: int

    model_config = {"from_attributes": True}