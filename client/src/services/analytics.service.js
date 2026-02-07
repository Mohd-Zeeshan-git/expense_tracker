import API from './api'

export const getCategoryAnalytics = () =>
  API.get('/expenses/analytics/category')

export const getMonthlyAnalytics = () =>
  API.get('/expenses/analytics/monthly')
