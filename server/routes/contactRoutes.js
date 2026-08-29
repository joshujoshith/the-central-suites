import { Router } from 'express'
import { validateContact, createEnquiry } from '../controllers/contactController.js'

const router = Router()

router.post('/', validateContact, createEnquiry)

export default router
