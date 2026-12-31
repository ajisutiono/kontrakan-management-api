import { describe, expect, it } from 'vitest'

import BookingQuery from '../BookingQuery.js'

const VALID_UUID = '3f2c1d9e-7a4b-4c6e-9b1a-0d5e8f2a1c34'

describe('BookingQuery entity', () => {
  it('should use default values when nothing is given', () => {
    const query = new BookingQuery({})

    expect(query.page).toBe(1)
    expect(query.limit).toBe(10)
    expect(query.filters).toEqual({})
  })

  it('should keep all given values', () => {
    const query = new BookingQuery({ page: 2, limit: 50, status: 'active', roomId: VALID_UUID })

    expect(query.page).toBe(2)
    expect(query.limit).toBe(50)
    expect(query.filters).toEqual({ status: 'active', roomId: VALID_UUID })
  })

  it.each([
    ['page is 0', { page: 0 }, 'BOOKING_QUERY.INVALID_PAGE'],
    ['page is not an integer', { page: 1.5 }, 'BOOKING_QUERY.INVALID_PAGE'],
    ['page is NaN', { page: NaN }, 'BOOKING_QUERY.INVALID_PAGE'],
    ['limit is 0', { limit: 0 }, 'BOOKING_QUERY.INVALID_LIMIT'],
    ['limit is negative', { limit: -1 }, 'BOOKING_QUERY.INVALID_LIMIT'],
    ['limit is above 100', { limit: 101 }, 'BOOKING_QUERY.INVALID_LIMIT'],
    ['limit is NaN', { limit: NaN }, 'BOOKING_QUERY.INVALID_LIMIT'],
    ['status is unknown', { status: 'foo' }, 'BOOKING_QUERY.INVALID_STATUS'],
    ['roomId is not a UUID', { roomId: 'abc' }, 'BOOKING_QUERY.INVALID_ROOM_ID'],
    ['roomId is not a string', { roomId: 123 }, 'BOOKING_QUERY.INVALID_ROOM_ID'],
  ])('should throw error when %s', (_, payload, code) => {
    expect(() => new BookingQuery(payload)).toThrowError(code)
  })

  describe('fromQueryString function', () => {
    it('should convert page and limit to numbers', () => {
      const query = BookingQuery.fromQueryString({
        page: '2',
        limit: '20',
        status: 'cancelled',
        roomId: VALID_UUID,
      })

      expect(query.page).toBe(2)
      expect(query.limit).toBe(20)
      expect(query.filters).toEqual({ status: 'cancelled', roomId: VALID_UUID })
    })

    it('should use default values when the query is empty', () => {
      const query = BookingQuery.fromQueryString({})

      expect(query.page).toBe(1)
      expect(query.limit).toBe(10)
      expect(query.filters).toEqual({})
    })

    it('should treat empty strings as not given', () => {
      const query = BookingQuery.fromQueryString({ page: '', limit: '', status: '', roomId: '' })

      expect(query.page).toBe(1)
      expect(query.limit).toBe(10)
      expect(query.filters).toEqual({})
    })

    it('should throw error when page is not numeric', () => {
      expect(() => BookingQuery.fromQueryString({ page: 'abc' }))
        .toThrowError('BOOKING_QUERY.INVALID_PAGE')
    })
  })
})