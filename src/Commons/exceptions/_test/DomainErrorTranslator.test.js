import { describe, expect, it } from 'vitest'

import DomainErrorTranslator from '../DomainErrorTranslator.js'
import InvariantError from '../InvariantError.js'

describe('DomainErrorTranslator', () => {

  describe('translate', () => {
    it('should translate REGISTER_USER.NOT_CONTAIN_NEEDED_PROPERTY correctly', () => {
      const error = new Error('REGISTER_USER.NOT_CONTAIN_NEEDED_PROPERTY')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena properti yang dibutuhkan tidak ada')
    })

    it('should translate REGISTER_USER.NOT_MEET_DATA_TYPE_SPECIFICATION correctly', () => {
      const error = new Error('REGISTER_USER.NOT_MEET_DATA_TYPE_SPECIFICATION')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena tipe data tidak sesuai')
    })

    it('should translate REGISTER_USER.NAME_TOO_LONG correctly', () => {
      const error = new Error('REGISTER_USER.NAME_TOO_LONG')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena nama terlalu panjang')
    })

    it('should translate REGISTER_USER.EMAIL_TOO_LONG correctly', () => {
      const error = new Error('REGISTER_USER.EMAIL_TOO_LONG')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena email terlalu panjang')
    })

    it('should translate REGISTER_USER.PASSWORD_BELOW_MINIMUM_LENGTH correctly', () => {
      const error = new Error('REGISTER_USER.PASSWORD_BELOW_MINIMUM_LENGTH')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena password terlalu pendek')
    })

    it('should translate REGISTER_USER.INVALID_EMAIL correctly', () => {
      const error = new Error('REGISTER_USER.INVALID_EMAIL')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena format email tidak valid')
    })

    it('should translate REGISTER_USER.INVALID_ROLE correctly', () => {
      const error = new Error('REGISTER_USER.INVALID_ROLE')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena role tidak valid')
    })

    it('should translate REGISTER_USER.NAME_CONTAIN_RESTRICTED_CHARACTER correctly', () => {
      const error = new Error('REGISTER_USER.NAME_CONTAIN_RESTRICTED_CHARACTER')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena nama mengandung karakter terlarang')
    })

    // RegexPasswordValidator errors
    it('should translate REGEX_PASSWORD_VALIDATOR.MISSING_UPPERCASE correctly', () => {
      const error = new Error('REGEX_PASSWORD_VALIDATOR.MISSING_UPPERCASE')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena password harus mengandung huruf besar')
    })

    it('should translate REGEX_PASSWORD_VALIDATOR.MISSING_NUMBER correctly', () => {
      const error = new Error('REGEX_PASSWORD_VALIDATOR.MISSING_NUMBER')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena password harus mengandung angka')
    })

    it('should translate REGEX_PASSWORD_VALIDATOR.MISSING_SYMBOL correctly', () => {
      const error = new Error('REGEX_PASSWORD_VALIDATOR.MISSING_SYMBOL')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat user baru karena password harus mengandung simbol')
    })

    // 500 error
    it('should return the same error when error message is not recognized', () => {
      const error = new Error('UNKNOWN_ERROR')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBe(error)
    })

    it('should return the same error when error is already a ClientError', () => {
      const error = new InvariantError('some invariant error')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBe(error)
    })

    it('should translate LOGIN_USER.NOT_CONTAIN_NEEDED_PROPERTY', () => {
      const error = new Error('LOGIN_USER.NOT_CONTAIN_NEEDED_PROPERTY')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('harus memasukkan email dan password')
    })

    it('should translate LOGIN_USER.NOT_MEET_DATA_TYPE_SPECIFICATION', () => {
      const error = new Error('LOGIN_USER.NOT_MEET_DATA_TYPE_SPECIFICATION')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('email dan password harus string')
    })

    // Authentication Errors
    it('should translate REFRESH_AUTHENTICATION.NOT_CONTAIN_NEEDED_PROPERTY', () => {
      const error = new Error('REFRESH_AUTHENTICATION.NOT_CONTAIN_NEEDED_PROPERTY')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('property yang dibutuhkan tidak ada')
    })

    it('should translate REFRESH_AUTHENTICATION.NOT_MEET_DATA_TYPE_SPECIFICATION', () => {
      const error = new Error('REFRESH_AUTHENTICATION.NOT_MEET_DATA_TYPE_SPECIFICATION')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('harus memasukkan tipe data yang sesuai')
    })

    it('should translate DELETE_AUTHENTICATION.NOT_CONTAIN_NEEDED_PROPERTY', () => {
      const error = new Error('DELETE_AUTHENTICATION.NOT_CONTAIN_NEEDED_PROPERTY')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('property yang dibutuhkan tidak ada')
    })

    it('should translate DELETE_AUTHENTICATION.NOT_MEET_DATA_TYPE_SPECIFICATION', () => {
      const error = new Error('DELETE_AUTHENTICATION.NOT_MEET_DATA_TYPE_SPECIFICATION')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('harus memasukkan tipe data yang sesuai')
    })

    it('should translate REGISTER_ROOM.NOT_CONTAIN_NEEDED_PROPERTY', () => {
      const error = new Error('REGISTER_ROOM.NOT_CONTAIN_NEEDED_PROPERTY')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat kamar baru karena properti yang dibutuhkan tidak ada')
    })

    it('should translate REGISTER_ROOM.NOT_MEET_DATA_TYPE_SPECIFICATION', () => {
      const error = new Error('REGISTER_ROOM.NOT_MEET_DATA_TYPE_SPECIFICATION')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat kamar baru karena tipe data tidak sesuai')
    })

    it('should translate REGISTER_ROOM.ROOM_NUMBER_TOO_LONG', () => {
      const error = new Error('REGISTER_ROOM.ROOM_NUMBER_TOO_LONG')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat kamar baru karena nomor kamar terlalu panjang')
    })

    it('should translate REGISTER_ROOM.TYPE_TOO_LONG', () => {
      const error = new Error('REGISTER_ROOM.TYPE_TOO_LONG')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat kamar baru karena type terlalu panjang')
    })

    it('should translate REGISTER_ROOM.INVALID_PRICE', () => {
      const error = new Error('REGISTER_ROOM.INVALID_PRICE')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat kamar baru karena harga harus berupa angka minimal 0')
    })

    it('should translate REGISTER_ROOM.INVALID_FACILITIES', () => {
      const error = new Error('REGISTER_ROOM.INVALID_FACILITIES')
      const translatedError = DomainErrorTranslator.translate(error)
      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat kamar baru karena fasilitas harus berupa daftar teks tidak kosong, maksimal 20 item dan 50 karakter per item')
    })

    // UpdateRoom errors
    it.each([
      ['UPDATE_ROOM.NEED_AT_LEAST_ONE_PROPERTY', 'tidak dapat mengupdate kamar karena tidak ada properti yang dikirim'],
      ['UPDATE_ROOM.NOT_MEET_DATA_TYPE_SPECIFICATION', 'tidak dapat mengupdate kamar karena tipe data tidak sesuai'],
      ['UPDATE_ROOM.INVALID_STATUS', 'tidak dapat mengupdate kamar karena status tidak valid'],
      ['UPDATE_ROOM.ROOM_NUMBER_TOO_LONG', 'tidak dapat mengupdate kamar karena nomor kamar terlalu panjang'],
      ['UPDATE_ROOM.TYPE_TOO_LONG', 'tidak dapat mengupdate kamar karena type terlalu panjang'],
      ['UPDATE_ROOM.INVALID_PRICE', 'tidak dapat mengupdate kamar karena harga harus berupa angka minimal 0'],
      ['UPDATE_ROOM.INVALID_FACILITIES', 'tidak dapat mengupdate kamar karena fasilitas harus berupa daftar teks tidak kosong, maksimal 20 item dan 50 karakter per item'],
    ])('should translate %s correctly', (code, message) => {
      const translatedError = DomainErrorTranslator.translate(new Error(code))

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe(message)
    })

    // RoomQuery errors
    it.each([
      ['ROOM_QUERY.INVALID_PAGE', 'tidak dapat mengambil daftar kamar karena page harus bilangan bulat minimal 1'],
      ['ROOM_QUERY.INVALID_LIMIT', 'tidak dapat mengambil daftar kamar karena limit harus bilangan bulat antara 1 dan 100'],
      ['ROOM_QUERY.INVALID_OWNER_ID', 'tidak dapat mengambil daftar kamar karena ownerId harus berupa UUID yang valid'],
      ['ROOM_QUERY.INVALID_PRICE', 'tidak dapat mengambil daftar kamar karena minPrice dan maxPrice harus berupa angka minimal 0'],
    ])('should translate %s correctly', (code, message) => {
      const translatedError = DomainErrorTranslator.translate(new Error(code))

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe(message)
    })

    // BookingQuery errors
    it.each([
      ['BOOKING_QUERY.INVALID_PAGE', 'tidak dapat mengambil daftar booking karena page harus bilangan bulat minimal 1'],
      ['BOOKING_QUERY.INVALID_LIMIT', 'tidak dapat mengambil daftar booking karena limit harus bilangan bulat antara 1 dan 100'],
      ['BOOKING_QUERY.INVALID_STATUS', 'tidak dapat mengambil daftar booking karena status harus active atau cancelled'],
      ['BOOKING_QUERY.INVALID_ROOM_ID', 'tidak dapat mengambil daftar booking karena roomId harus berupa UUID yang valid'],
    ])('should translate %s correctly', (code, message) => {
      const translatedError = DomainErrorTranslator.translate(new Error(code))

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe(message)
    })

    // RoomId errors
    it('should translate ROOM_ID.INVALID_UUID', () => {
      const error = new Error('ROOM_ID.INVALID_UUID')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('id kamar harus berupa UUID yang valid')
    })

    // BookingId errors
    it('should translate BOOKING_ID.INVALID_UUID', () => {
      const error = new Error('BOOKING_ID.INVALID_UUID')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('id booking harus berupa UUID yang valid')
    })

    // RegisterBooking errors
    it('should translate REGISTER_BOOKING.INVALID_ROOM_ID', () => {
      const error = new Error('REGISTER_BOOKING.INVALID_ROOM_ID')
      const translatedError = DomainErrorTranslator.translate(error)

      expect(translatedError).toBeInstanceOf(InvariantError)
      expect(translatedError.message).toBe('tidak dapat membuat booking karena id kamar harus berupa UUID yang valid')
    })
  })
})