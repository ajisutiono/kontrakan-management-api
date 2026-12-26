import { afterEach, describe, expect, it, vi } from 'vitest'
import jwt from 'jsonwebtoken'

import config from '../../../Commons/config.js'
import InvariantError from '../../../Commons/exceptions/InvariantError.js'
import AuthorizationError from '../../../Commons/exceptions/AuthorizationError.js'
import JwtTokenManager from '../JwtTokenManager.js'

describe('JwtTokenManager', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  describe('createAccessToken function', () => {
    it('should create accessToken correctly', async() => {
      const payload = {
        email: 'testing@mail.com'
      }

      const mockJwtToken = {
        sign: vi.fn().mockImplementation(() => 'mock_token')
      }

      const jwtTokenManager = new JwtTokenManager({jwt: mockJwtToken})

      const accessToken = await jwtTokenManager.createAccessToken(payload)

      expect(mockJwtToken.sign).toBeCalledWith(
        payload,
        config.token.accessTokenKey,
        { expiresIn: config.token.accessTokenAge },
      )
      expect(accessToken).toBe('mock_token')
    })

    it('should contain exp equal to iat + accessTokenAge', async () => {
      const jwtTokenManager = new JwtTokenManager({ jwt })

      const token = await jwtTokenManager.createAccessToken({ email: 'testing@mail.com' })
      const { iat, exp } = await jwtTokenManager.decodePayload(token)

      expect(exp).toBeDefined()
      expect(exp - iat).toBe(config.token.accessTokenAge)
    })
  })

  describe('createRefreshToken function', () => {
    it('should create refreshToken correctly', async() => {
      const payload = {
        email: 'testing@mail.com'
      }

      const mockJwtToken = {
        sign: vi.fn().mockImplementation(() => 'mock_token')
      }

      const jwtTokenManager = new JwtTokenManager({jwt: mockJwtToken})

      const refreshToken = await jwtTokenManager.createRefreshToken(payload)

      expect(mockJwtToken.sign).toBeCalledWith(
        payload,
        config.token.refreshTokenKey,
        { expiresIn: config.token.refreshTokenAge },
      )
      expect(refreshToken).toBe('mock_token')
    })


    it('should contain exp equal to iat + refreshTokenAge', async () => {
      const jwtTokenManager = new JwtTokenManager({ jwt })

      const token = await jwtTokenManager.createRefreshToken({ email: 'testing@mail.com' })
      const { iat, exp } = await jwtTokenManager.decodePayload(token)

      expect(exp).toBeDefined()
      expect(exp - iat).toBe(config.token.refreshTokenAge)
    })
  })

  describe('verifyRefreshToken function', () => {
    it('should throw InvariantError when verification failed', async () => {
      const jwtTokenManager = new JwtTokenManager({jwt})
      vi.spyOn(jwt, 'verify').mockImplementationOnce(() => {
        throw new Error('invalid token')
      })

      await expect(jwtTokenManager.verifyRefreshToken('invalid_token'))
        .rejects.toThrowError('refresh token tidak valid')
      await expect(jwtTokenManager.verifyRefreshToken('invalid_token'))
        .rejects.toBeInstanceOf(InvariantError)
    })

    it('should not throw when refresh token valid', async () => {
      const jwtTokenManager = new JwtTokenManager({jwt})
      vi.spyOn(jwt, 'verify').mockImplementationOnce(() => ({ email: 'testing@mail.com' }))

      await expect(jwtTokenManager.verifyRefreshToken('valid_token'))
        .resolves.not.toThrow()
    })


    it('should reject expired refresh token', async () => {
      vi.useFakeTimers()
      const jwtTokenManager = new JwtTokenManager({ jwt })

      const token = await jwtTokenManager.createRefreshToken({ email: 'testing@mail.com' })
      vi.advanceTimersByTime((config.token.refreshTokenAge + 1) * 1000)

      await expect(jwtTokenManager.verifyRefreshToken(token))
        .rejects.toBeInstanceOf(InvariantError)
    })
  })

  describe('decodePayload function', () => {
    it('should decode payload correctly', async () => {
      const payload = { email: 'testing@mail.com' }
      const mockJwtToken = {
        decode: vi.fn().mockReturnValue(payload)
      }
      const jwtTokenManager = new JwtTokenManager({jwt: mockJwtToken})

      const decoded = await jwtTokenManager.decodePayload('some_token')

      expect(mockJwtToken.decode).toBeCalledWith('some_token')
      expect(decoded).toEqual(payload)
    })
  })

  describe('verifyAccessToken function', () => {
    it('should throw AuthorizationError when verification token failed', async () => {
      const jwtTokenManager = new JwtTokenManager({jwt})
      vi.spyOn(jwt, 'verify').mockImplementationOnce(() => {
        throw new Error('authorization error')
      })

      await expect(jwtTokenManager.verifyAccessToken('invalid_token'))
        .rejects.toThrowError('access token tidak valid')
      await expect(jwtTokenManager.verifyAccessToken('invalid_token'))
        .rejects.toBeInstanceOf(AuthorizationError)
    })

    it('should not throw when access token valid', async () => {
      const jwtTokenManager = new JwtTokenManager({jwt})
      vi.spyOn(jwt, 'verify').mockImplementationOnce(() => ({ email: 'testing@mail.com' }))

      await expect(jwtTokenManager.verifyAccessToken('valid_token'))
        .resolves.not.toThrow()
    })

    it('should reject expired access token', async () => {
      vi.useFakeTimers()
      const jwtTokenManager = new JwtTokenManager({ jwt })

      const token = await jwtTokenManager.createAccessToken({ email: 'testing@mail.com' })
      vi.advanceTimersByTime((config.token.accessTokenAge + 1) * 1000)

      await expect(jwtTokenManager.verifyAccessToken(token))
        .rejects.toBeInstanceOf(AuthorizationError)
    })
  })
})