import express from 'express'
import { budgetStatus, setBudget } from '../controllers/budget.controller.js'
import protect from '../middleware/auth.middleware.js'

const router = express.Router()
router.use(protect)

router.post('/', setBudget)
router.get('/status', budgetStatus)

export default router
