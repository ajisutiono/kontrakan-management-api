import { rateLimit, ipKeyGenerator } from 'express-rate-limit'

const getClientKey = (req) => ipKeyGenerator(req.headers['x-real-ip'] ?? req.ip)

const createLoginRateLimiter = ({ windowMs = 15 * 60 * 1000, max = 10 } = {}) =>
  rateLimit({
    windowMs,
    limit: max,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    keyGenerator: getClientKey,
    message: {
      status: 'fail',
      message: 'terlalu banyak percobaan login yang gagal, coba lagi beberapa menit lagi',
    },
  })

export default createLoginRateLimiter