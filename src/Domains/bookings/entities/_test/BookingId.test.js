import { describe, expect, it } from 'vitest'

import BookingId from '../BookingId.js'

describe('BookingId entity', () => {

  it('should throw error when id is undefined', () => {
    expect(() => new BookingId(undefined)).toThrowError('BOOKING_ID.INVALID_UUID')
  })

  it('should throw error when id is not a string', () => {
    expect(() => new BookingId(123)).toThrowError('BOOKING_ID.INVALID_UUID')
  })

  it('should throw error when id is not a valid UUID', () => {
    expect(() => new BookingId('abc')).toThrowError('BOOKING_ID.INVALID_UUID')
  })

  it('should create correctly with a valid UUID', () => {
    const id = '3f2b8c1e-5a4d-4e6f-9b7a-1c2d3e4f5a6b'

    const bookingId = new BookingId(id)

    expect(bookingId.value).toBe(id)
  })

})