# Personal Finance Tracker

### A Full-Stack Web Application for Income and Expense Management

## 1. Introduction

The Personal Finance Tracker is a web-based application developed to help users manage their personal finances efficiently. It allows users to record income and expenses, organize transactions into categories, monitor spending patterns, and view financial summaries through an interactive dashboard.

The application provides a centralized platform for maintaining financial records digitally.

## 2. Project Objectives

- To simplify personal income and expense management.
- To maintain financial records in one place.
- To categorize transactions for better understanding.
- To provide a clear summary of income and expenses.
- To visualize spending patterns through charts.
- To provide secure user authentication.

## 3. Key Features

### User Authentication
- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- User-specific financial records.

### Income Management
- Add income details.
- Record income amounts and categories.
- View and manage income records.

### Expense Management
- Add daily expenses.
- Categorize expenses.
- View expense history.
- Edit and delete expense records.

### Dashboard
- View financial summaries.
- Display total income and expenses.
- Visualize spending through charts.
- Monitor financial activities.

### Transaction Management
- View transaction records.
- Search and filter transactions.
- Organize financial information.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| React.js | Frontend development |
| Vite | Frontend development environment |
| JavaScript | Application functionality |
| HTML and CSS | User interface design |
| PostgreSQL | Database management |
| SQLAlchemy | Database ORM |
| JWT | Authentication |
| Axios | API communication |
| Chart.js | Data visualization |

## 5. System Architecture

The application follows a full-stack architecture consisting of three main components:

1. **Frontend:** React provides the user interface and user interactions.
2. **Backend:** FastAPI handles API requests, authentication, and application logic.
3. **Database:** PostgreSQL stores user information, income records, and expense records.

Axios is used for communication between the frontend and backend.

## 6. Project Structure

```text
Personal-Finance-Tracker/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   ├── auth.py
│   │   │   ├── expense.py
│   │   │   └── income.py
│   │   ├── auth.py
│   │   ├── database.py
│   │   ├── dependencies.py
│   │   ├── main.py
│   │   ├── models.py
│   │   └── schemas.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── Login.jsx
│   │   ├── api.js
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## 7. Application Screenshots

### Dashboard
The dashboard provides an overview of income, expenses, and financial activities.

![Dashboard](dashboard.png)

### Transactions and Filters
Users can view, search, and filter their financial transactions.

![Transactions and Filters](transactions-and-filters.png)

### Add Expense
Users can enter and record their daily expenses.

![Add Expense](add-expense.png)

## 8. Live Application

- **Frontend:** https://personal-expense-tracker-frontend-7the.onrender.com
- **Backend API:** https://personal-expense-tracker-backend-ej5v.onrender.com

## 9. Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- PostgreSQL
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/marpuriharika2829-del/Personal-Finance-Tracker.git
cd Personal-Finance-Tracker
```

### Step 2: Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the database connection and environment variables in the `.env` file.

Start the backend server:

```bash
uvicorn app.main:app --reload
```

### Step 3: Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 10. Security

- Passwords are stored using password hashing.
- JWT-based authentication protects user operations.
- Database operations are handled through SQLAlchemy.
- Environment variables are used for configuration.

## 11. Future Enhancements

- Monthly and yearly financial reports.
- Budget planning and budget alerts.
- Export transactions to PDF and Excel.
- Savings goals and progress tracking.
- Improved mobile-friendly interface.
- Advanced financial analytics.

## 12. Learning Outcomes

This project helped in understanding:

- Full-stack web application development.
- REST API development using FastAPI.
- React frontend development.
- PostgreSQL database integration.
- User authentication and authorization.
- Web application deployment.

## 13. Developed By

**Harika Marpuri**

B.Tech – Computer Science and Engineering (Artificial Intelligence)


## 14. Conclusion

The Personal Finance Tracker provides a simple and effective solution for managing personal financial activities. It helps users record transactions, organize expenses, monitor income, and understand spending habits through a centralized dashboard.

This project demonstrates the practical implementation of frontend development, backend API integration, database management, and application deployment.
