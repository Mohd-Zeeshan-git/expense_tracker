import API from './api'

export const getExpenses = () => API.get('/expenses')
export const addExpense = (data) => API.post('/expenses', data)
export const deleteExpense = (id) => API.delete(`/expenses/${id}`)
