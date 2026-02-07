import API from './api'

export const setBudget = (data) => API.post('/budget', data)
export const getBudgetStatus = () => API.get('/budget/status')
