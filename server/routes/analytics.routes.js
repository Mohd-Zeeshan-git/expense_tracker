import express from 'express'
import {
    categoryAnalytics,
    monthlyAnalytics
} from '../controllers/analytics.controller.js'
import protect from '../middleware/auth.middleware.js'

const router = express.Router()
router.use(protect)

router.get('/category', categoryAnalytics)
router.get('/monthly', monthlyAnalytics)

export default router
