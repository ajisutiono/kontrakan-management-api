import { describe, expect, it } from 'vitest'

import RoomQuery from '../RoomQuery.js'

describe('RoomQuery entity', () => {
  const ownerId = '3f79ea28-557d-45ca-aa20-a8fffea6c00a'

  it('should use default page and limit when no value given', () => {
    const roomQuery = new RoomQuery({})

    expect(roomQuery.page).toBe(1)
    expect(roomQuery.limit).toBe(10)
    expect(roomQuery.filters).toEqual({})
  })

  it('should create RoomQuery correctly with all values', () => {
    const roomQuery = new RoomQuery({ page: 2, limit: 5, ownerId, minPrice: 100000, maxPrice: 500000 })

    expect(roomQuery.page).toBe(2)
    expect(roomQuery.limit).toBe(5)
    expect(roomQuery.filters).toEqual({ ownerId, minPrice: 100000, maxPrice: 500000 })
  })

  it.each([0, -1, 1.5, NaN])('should throw INVALID_PAGE when page is %s', (page) => {
    expect(() => new RoomQuery({ page })).toThrowError('ROOM_QUERY.INVALID_PAGE')
  })

  it.each([0, -1, 101, 1.5, NaN])('should throw INVALID_LIMIT when limit is %s', (limit) => {
    expect(() => new RoomQuery({ limit })).toThrowError('ROOM_QUERY.INVALID_LIMIT')
  })

  it.each(['abc', 123])('should throw INVALID_OWNER_ID when ownerId is %s', (value) => {
    expect(() => new RoomQuery({ ownerId: value })).toThrowError('ROOM_QUERY.INVALID_OWNER_ID')
  })

  it.each([
    ['negative minPrice', { minPrice: -1 }],
    ['NaN minPrice', { minPrice: NaN }],
    ['negative maxPrice', { maxPrice: -1 }],
    ['NaN maxPrice', { maxPrice: NaN }],
    ['valid minPrice with negative maxPrice', { minPrice: 100, maxPrice: -1 }],
  ])('should throw INVALID_PRICE for %s', (_name, payload) => {
    expect(() => new RoomQuery(payload)).toThrowError('ROOM_QUERY.INVALID_PRICE')
  })

  describe('fromQueryString', () => {
    it('should convert query string values to numbers', () => {
      const roomQuery = RoomQuery.fromQueryString({
        page: '2', limit: '5', ownerId, minPrice: '100000', maxPrice: '500000',
      })

      expect(roomQuery.page).toBe(2)
      expect(roomQuery.limit).toBe(5)
      expect(roomQuery.filters).toEqual({ ownerId, minPrice: 100000, maxPrice: 500000 })
    })

    it('should use defaults when query is empty', () => {
      const roomQuery = RoomQuery.fromQueryString({})

      expect(roomQuery.page).toBe(1)
      expect(roomQuery.limit).toBe(10)
      expect(roomQuery.filters).toEqual({})
    })

    it('should throw when a query value is not a number', () => {
      expect(() => RoomQuery.fromQueryString({ page: 'abc' })).toThrowError('ROOM_QUERY.INVALID_PAGE')
    })
  })
})