import { describe, expect, it } from 'vitest'

import RegisterRoom from '../RegisterRoom.js'

describe('RegisterRoom entity', () => {

  it('should throw error when payload not contain needed property', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      // missing price
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.NOT_CONTAIN_NEEDED_PROPERTY')
  })

  it('should throw error when price is not a number', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: '500000', // should number
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.NOT_MEET_DATA_TYPE_SPECIFICATION')
  })

  it('should throw error when facilities is not an array', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: 500000,
      facilities: { 1: 'AC' }, // should array
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.NOT_MEET_DATA_TYPE_SPECIFICATION')
  })

  it('should throw error when room_number more than 10 characters', () => {
    const payload = {
      owner_id: '100',
      room_number: '1'.repeat(11),
      type: '4 x 5 meter',
      price: 500000,
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.ROOM_NUMBER_TOO_LONG')
  })

  it('should throw error when type more than 50 characters', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: 'a'.repeat(51),
      price: 500000,
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.TYPE_TOO_LONG')
  })

  it('should throw error when price is negative', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: -5000,
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.INVALID_PRICE')
  })

  it('should throw error when price is not a finite number', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: Infinity,
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.INVALID_PRICE')
  })

  it('should throw error when facilities contain a non-string item', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: 500000,
      facilities: ['AC', 123],
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.INVALID_FACILITIES')
  })

  it('should throw error when facilities contain an empty string', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: 500000,
      facilities: ['AC', '   '],
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.INVALID_FACILITIES')
  })

  it('should throw error when a facility is more than 50 characters', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: 500000,
      facilities: ['a'.repeat(51)],
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.INVALID_FACILITIES')
  })

  it('should throw error when facilities have more than 20 items', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: 500000,
      facilities: Array.from({ length: 21 }, (_, i) => `item ${i}`),
    }

    expect(() => new RegisterRoom(payload)).toThrowError('REGISTER_ROOM.INVALID_FACILITIES')
  })

  it('should create correctly when price is 0', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: 0,
    }

    const registerRoom = new RegisterRoom(payload)

    expect(registerRoom.price).toBe(0)
  })

  it('should create correctly with valid payload with facilities', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: 500000,
      facilities: ['sleeping equipment', 'bathroom'], // array
    }

    const registerRoom = new RegisterRoom(payload)

    expect(registerRoom.owner_id).toBe(payload.owner_id)
    expect(registerRoom.room_number).toBe(payload.room_number)
    expect(registerRoom.type).toBe(payload.type)
    expect(registerRoom.price).toBe(payload.price)
    expect(registerRoom.facilities).toEqual(payload.facilities)
  })

  it('should create correctly with valid payload without facilities', () => {
    const payload = {
      owner_id: '100',
      room_number: '01',
      type: '4 x 5 meter',
      price: 500000,
    }

    const registerRoom = new RegisterRoom(payload)

    expect(registerRoom.owner_id).toBe(payload.owner_id)
    expect(registerRoom.room_number).toBe(payload.room_number)
    expect(registerRoom.type).toBe(payload.type)
    expect(registerRoom.price).toBe(payload.price)
    expect(registerRoom.facilities).toBeUndefined()
  })

})