
import { useState, useEffect } from 'react'
import './App.css'
import API from './api'
import Login from './Login'

import { Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('token')
  )

  // Expenses
  const [expenses, setExpenses] = useState([])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [date, setDate] = useState('')
  const [editId, setEditId] = useState(null)

  // Income
  const [incomes, setIncomes] = useState([])
  const [incomeTitle, setIncomeTitle] = useState('')
  const [incomeAmount, setIncomeAmount] = useState('')
  const [incomeSource, setIncomeSource] = useState('')
  const [incomeDate, setIncomeDate] = useState('')
  const [incomeEditId, setIncomeEditId] = useState(null)

  const [loading, setLoading] = useState(false)

  // Search and filter
  const [search, setSearch] = useState('')
  const [selectedMonth, setSelectedMonth] = useState('')

  // Dashboard calculations
  const totalIncome = incomes.reduce(
    (total, income) => total + Number(income.amount), 0
  )

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount), 0
  )

  const totalBalance = totalIncome - totalExpenses

  const filteredExpenses = expenses.filter((expense) => {
    const matchesMonth =
      selectedMonth === '' ||
      expense.expense_date.startsWith(selectedMonth)

    const matchesSearch =
      expense.title.toLowerCase().includes(search.toLowerCase()) ||
      expense.category.toLowerCase().includes(search.toLowerCase())

    return matchesMonth && matchesSearch
  })

  // Expense chart
  const categoryTotals = filteredExpenses.reduce((result, expense) => {
    const expenseCategory = expense.category

    result[expenseCategory] =
      (result[expenseCategory] || 0) + Number(expense.amount)

    return result
  }, {})

  const chartData = {
    labels: Object.keys(categoryTotals),
    datasets: [{
      label: 'Expenses',
      data: Object.values(categoryTotals),
      backgroundColor: [
        '#6366f1',
        '#f59e0b',
        '#10b981',
        '#ec4899',
        '#8b5cf6'
      ],
      borderWidth: 1
    }]
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  }

  useEffect(() => {
    if (isLoggedIn) {
      fetchExpenses()
      fetchIncome()
    }
  }, [isLoggedIn])

  // Fetch expenses
  async function fetchExpenses() {
    setLoading(true)

    try {
      const response = await API.get('/expenses/')
      setExpenses(response.data)
    } catch (error) {
      if (error.response?.status === 401) {
        logout()
      } else {
        alert('Unable to load expenses. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Fetch income
  async function fetchIncome() {
    try {
      const response = await API.get('/income/')
      setIncomes(response.data)
    } catch (error) {
      if (error.response?.status === 401) {
        logout()
      } else {
        alert('Unable to load income. Please try again.')
      }
    }
  }

  function logout() {
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    setExpenses([])
    setIncomes([])
    clearExpenseForm()
    clearIncomeForm()
  }

  // Clear expense form
  function clearExpenseForm() {
    setTitle('')
    setAmount('')
    setCategory('')
    setDate('')
    setEditId(null)
  }

  // Clear income form
  function clearIncomeForm() {
    setIncomeTitle('')
    setIncomeAmount('')
    setIncomeSource('')
    setIncomeDate('')
    setIncomeEditId(null)
  }

  // Add or update expense
  async function addExpense(e) {
    e.preventDefault()

    if (!title.trim() || !amount || !category || !date) {
      alert('Please fill all fields!')
      return
    }

    if (Number(amount) <= 0) {
      alert('Enter a valid amount!')
      return
    }

    const expenseData = {
      title: title.trim(),
      amount: Number(amount),
      category,
      expense_date: date,
      description: ''
    }

    try {
      if (editId !== null) {
        await API.put(`/expenses/${editId}`, expenseData)
        alert('Expense updated successfully!')
      } else {
        await API.post('/expenses/', expenseData)
        alert('Expense added successfully!')
      }

      clearExpenseForm()
      fetchExpenses()

    } catch (error) {
      alert(
        error.response?.data?.detail ||
        'Unable to save expense. Please try again.'
      )
    }
  }

  function editExpense(expense) {
    setEditId(expense.id)
    setTitle(expense.title)
    setAmount(String(expense.amount))
    setCategory(expense.category)
    setDate(expense.expense_date)
  }

  async function deleteExpense(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this expense?'
    )

    if (!confirmDelete) return

    try {
      await API.delete(`/expenses/${id}`)
      alert('Expense deleted successfully!')

      if (editId === id) {
        clearExpenseForm()
      }

      fetchExpenses()

    } catch (error) {
      alert(
        error.response?.data?.detail ||
        'Unable to delete expense.'
      )
    }
  }

  // Add or update income
  async function addIncome(e) {
    e.preventDefault()

    if (
      !incomeTitle.trim() ||
      !incomeAmount ||
      !incomeSource ||
      !incomeDate
    ) {
      alert('Please fill all income fields!')
      return
    }

    if (Number(incomeAmount) <= 0) {
      alert('Enter a valid income amount!')
      return
    }

    const incomeData = {
      title: incomeTitle.trim(),
      amount: Number(incomeAmount),
      source: incomeSource,
      income_date: incomeDate,
      description: ''
    }

    try {
      if (incomeEditId !== null) {
        await API.put(`/income/${incomeEditId}`, incomeData)
        alert('Income updated successfully!')
      } else {
        await API.post('/income/', incomeData)
        alert('Income added successfully!')
      }

      clearIncomeForm()
      fetchIncome()

    } catch (error) {
      alert(
        error.response?.data?.detail ||
        'Unable to save income. Please try again.'
      )
    }
  }

  function editIncome(income) {
    setIncomeEditId(income.id)
    setIncomeTitle(income.title)
    setIncomeAmount(String(income.amount))
    setIncomeSource(income.source)
    setIncomeDate(income.income_date)
  }

  async function deleteIncome(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this income?'
    )

    if (!confirmDelete) return

    try {
      await API.delete(`/income/${id}`)
      alert('Income deleted successfully!')

      if (incomeEditId === id) {
        clearIncomeForm()
      }

      fetchIncome()

    } catch (error) {
      alert(
        error.response?.data?.detail ||
        'Unable to delete income.'
      )
    }
  }

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />
  }

  return (
    <div className="app">

      {/* Header */}
      <div className="header">
        <div>
          <h1>Personal Finance Tracker</h1>
          <p>Manage your money smartly!</p>
        </div>

        <button
          onClick={logout}
          style={{ background: '#dc2626' }}
        >
          Logout
        </button>
      </div>

      {/* Dashboard */}
      <div className="dashboard">

        <div className="summary-card">
          <h3>Total Balance</h3>
          <h2>₹{totalBalance.toLocaleString('en-IN')}</h2>
        </div>

        <div className="summary-card">
          <h3>Total Income</h3>
          <h2>₹{totalIncome.toLocaleString('en-IN')}</h2>
        </div>

        <div className="summary-card">
          <h3>Total Expenses</h3>
          <h2>₹{totalExpenses.toLocaleString('en-IN')}</h2>
        </div>

      </div>

      {/* Expense Chart */}
      <div className="content-card">
        <h2>Expense Category Chart</h2>

        {filteredExpenses.length > 0 ? (
          <div style={{ maxWidth: '400px', margin: 'auto' }}>
            <Pie data={chartData} options={chartOptions} />
          </div>
        ) : (
          <p>No expenses available for this selection.</p>
        )}
      </div>

      {/* Add Income */}
      <div className="content-card">

        <h2>
          {incomeEditId !== null ? 'Edit Income' : 'Add New Income'}
        </h2>

        <form onSubmit={addIncome}>

          <label>Income Title</label>
          <input
            type="text"
            placeholder="Enter income title"
            value={incomeTitle}
            onChange={(e) => setIncomeTitle(e.target.value)}
            required
          />

          <label>Amount</label>
          <input
            type="number"
            placeholder="Enter income amount"
            min="1"
            value={incomeAmount}
            onChange={(e) => setIncomeAmount(e.target.value)}
            required
          />

          <label>Income Source</label>
          <select
            value={incomeSource}
            onChange={(e) => setIncomeSource(e.target.value)}
            required
          >
            <option value="">Select Source</option>
            <option value="Salary">Salary</option>
            <option value="Business">Business</option>
            <option value="Freelancing">Freelancing</option>
            <option value="Investment">Investment</option>
            <option value="Other">Other</option>
          </select>

          <label>Date</label>
          <input
            type="date"
            value={incomeDate}
            onChange={(e) => setIncomeDate(e.target.value)}
            required
          />

          <button type="submit">
            {incomeEditId !== null ? 'Update Income' : 'Add Income'}
          </button>

          {incomeEditId !== null && (
            <button
              type="button"
              onClick={clearIncomeForm}
              style={{
                background: '#64748b',
                marginLeft: '10px'
              }}
            >
              Cancel
            </button>
          )}

        </form>
      </div>

      {/* Income Transactions */}
      <div className="content-card">

        <h2>Income Transactions</h2>

        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Source</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {incomes.map((income) => (
              <tr key={income.id}>
                <td>{income.title}</td>
                <td>{income.source}</td>
                <td>{income.income_date}</td>
                <td>₹{income.amount}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => editIncome(income)}
                    style={{ marginRight: '8px' }}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteIncome(income.id)}
                    style={{ background: '#dc2626' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {incomes.length === 0 && (
              <tr>
                <td colSpan="5">
                  No income records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

      {/* Add Expense */}
      <div className="content-card">

        <h2>
          {editId !== null ? 'Edit Expense' : 'Add New Expense'}
        </h2>

        <form onSubmit={addExpense}>

          <label>Expense Title</label>
          <input
            type="text"
            placeholder="Enter expense name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Amount</label>
          <input
            type="number"
            placeholder="Enter amount"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Education">Education</option>
            <option value="Others">Others</option>
          </select>

          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <button type="submit">
            {editId !== null ? 'Update Expense' : 'Add Expense'}
          </button>

          {editId !== null && (
            <button
              type="button"
              onClick={clearExpenseForm}
              style={{
                background: '#64748b',
                marginLeft: '10px'
              }}
            >
              Cancel
            </button>
          )}

        </form>
      </div>

      {/* Recent Expense Transactions */}
      <div className="content-card">

        <h2>Recent Transactions</h2>

        <label>Search Expense</label>
        <input
          type="text"
          placeholder="Search by title or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <label>Filter by Month</label>
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        />

        <button
          type="button"
          onClick={() => {
            setSearch('')
            setSelectedMonth('')
          }}
          style={{
            background: '#64748b',
            margin: '10px 0'
          }}
        >
          Clear Filters
        </button>

        {loading ? (
          <p>Loading expenses...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredExpenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.title}</td>
                  <td>{expense.category}</td>
                  <td>{expense.expense_date}</td>
                  <td>₹{expense.amount}</td>

                  <td>
                    <button
                      type="button"
                      onClick={() => editExpense(expense)}
                      style={{ marginRight: '8px' }}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteExpense(expense.id)}
                      style={{ background: '#dc2626' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredExpenses.length === 0 && (
                <tr>
                  <td colSpan="5">
                    No matching expenses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}

      </div>

    </div>
  )
}

export default App
