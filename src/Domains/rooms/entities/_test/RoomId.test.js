import { describe, expect, it } from 'vitest'

import RoomId from '../RoomId.js'

describe('RoomId entity', () => {

  it('should throw error when id is undefined', () => {
    expect(() => new RoomId(undefined)).toThrowError('ROOM_ID.INVALID_UUID')
  })

  it('should throw error when id is not a string', () => {
    expect(() => new RoomId(123)).toThrowError('ROOM_ID.INVALID_UUID')
  })

  it('should throw error when id is not a valid UUID', () => {
    expect(() => new RoomId('abc')).toThrowError('ROOM_ID.INVALID_UUID')
  })

  it('should throw error when id has extra characters after a valid UUID', () => {
    expect(() => new RoomId('3f2b8c1e-5a4d-4e6f-9b7a-1c2d3e4f5a6bX')).toThrowError('ROOM_ID.INVALID_UUID')
  })

  it('should create correctly with a valid UUID', () => {
    const id = '3f2b8c1e-5a4d-4e6f-9b7a-1c2d3e4f5a6b'

    const roomId = new RoomId(id)

    expect(roomId.value).toBe(id)
  })

  it('should create correctly with an uppercase UUID', () => {
    const id = '3F2B8C1E-5A4D-4E6F-9B7A-1C2D3E4F5A6B'

    const roomId = new RoomId(id)

    expect(roomId.value).toBe(id)
  })

})