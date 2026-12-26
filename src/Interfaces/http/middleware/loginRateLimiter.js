import { rateLimit } from 'express-rate-limit'

const createLoginRateLimiter = ({ windowMs = 15 * 60 * 1000, max = 10 } = {}) =>
  rateLimit({
    windowMs,
    limit: max,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
      status: 'fail',
      message: 'terlalu banyak percobaan login yang gagal, coba lagi beberapa menit lagi',
    },
  })

export default createLoginRateLimiter