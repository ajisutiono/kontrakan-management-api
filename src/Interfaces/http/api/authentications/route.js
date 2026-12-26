import { Router } from 'express'

import createLoginRateLimiter from '../../middleware/loginRateLimiter.js'

const createAuthenticationsRouter = (controller) => {
  const router = Router()

  router.post('/', createLoginRateLimiter(), controller.postAuthentication)
  router.put('/', controller.putAuthentication)
  router.delete('/', controller.deleteAuthentication)

  return router
}

export default createAuthenticationsRouter