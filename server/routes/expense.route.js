import express from 'express'
import {
    addExpense,
    deleteExpense,
    getExpenses
} from '../controllers/expense.controller.js'
import protect from '../middleware/auth.middleware.js'

const router = express.Router()
router.use(protect)

router.get('/', getExpenses)
router.post('/', addExpense)
router.delete('/:id', deleteExpense)

export default router
