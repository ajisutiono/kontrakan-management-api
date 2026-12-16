const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

class BookingId {
  constructor(id) {
    if (typeof id !== 'string' || !UUID_REGEX.test(id)) {
      throw new Error('BOOKING_ID.INVALID_UUID')
    }

    this.value = id
  }
}

export default BookingId