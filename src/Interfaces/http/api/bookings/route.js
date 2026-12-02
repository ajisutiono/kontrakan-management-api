import { Router } from 'express'

import authMiddleware from '../../middleware/authMiddleware.js'

const createBookingRouter = (controller, container) => {
  const router = Router()

  router.post('/', authMiddleware(container), controller.postBooking)
  router.patch('/:id/cancel', authMiddleware(container), controller.cancelBooking)

  return router
}

export default createBookingRouter