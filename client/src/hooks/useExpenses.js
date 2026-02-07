import { useEffect, useState } from 'react'
import { getExpenses } from '../services/expense.service'

export const useExpenses = () => {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getExpenses().then(res => {
      setExpenses(res.data)
      setLoading(false)
    })
  }, [])

  return { expenses, setExpenses, loading }
}
