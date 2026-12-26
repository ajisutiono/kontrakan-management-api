import express from 'express'
import request from 'supertest'
import { describe, expect, it } from 'vitest'
import createLoginRateLimiter from '../loginRateLimiter.js'

const createApp = (options) => {
  const app = express()
  app.post('/login', createLoginRateLimiter(options), (req, res) => {
    const isSuccess = req.query.ok === '1'
    res.status(isSuccess ? 201 : 401).json({ status: isSuccess ? 'success' : 'fail' })
  })
  return app
}

describe('loginRateLimiter middleware', () => {
  it('should respond 429 with a JSON message after too many failed attempts', async () => {
    const app = createApp({ max: 2 })

    await request(app).post('/login')
    await request(app).post('/login')
    const response = await request(app).post('/login')

    expect(response.status).toBe(429)
    expect(response.body.status).toBe('fail')
    expect(response.body.message).toBe(
      'terlalu banyak percobaan login yang gagal, coba lagi beberapa menit lagi',
    )
  })

  it('should not count successful logins', async () => {
    const app = createApp({ max: 2 })

    await request(app).post('/login?ok=1')
    await request(app).post('/login?ok=1')
    await request(app).post('/login?ok=1')
    const response = await request(app).post('/login')

    expect(response.status).toBe(401)
  })

  it('should allow 10 failed attempts by default and block the 11th', async () => {
    const app = createApp()

    for (let i = 0; i < 10; i += 1) {
      const response = await request(app).post('/login')
      expect(response.status).toBe(401)
    }
    const blocked = await request(app).post('/login')

    expect(blocked.status).toBe(429)
  })

  it('should count failed attempts per x-real-ip header', async () => {
    const app = createApp({ max: 2 })

    await request(app).post('/login').set('X-Real-IP', '203.0.113.1')
    await request(app).post('/login').set('X-Real-IP', '203.0.113.1')
    const blocked = await request(app).post('/login').set('X-Real-IP', '203.0.113.1')

    expect(blocked.status).toBe(429)
  })

  it('should not block a different x-real-ip', async () => {
    const app = createApp({ max: 2 })

    await request(app).post('/login').set('X-Real-IP', '203.0.113.1')
    await request(app).post('/login').set('X-Real-IP', '203.0.113.1')
    const other = await request(app).post('/login').set('X-Real-IP', '203.0.113.2')

    expect(other.status).toBe(401)
  })
})