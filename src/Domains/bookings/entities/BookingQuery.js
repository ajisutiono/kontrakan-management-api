const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const VALID_STATUSES = ['active', 'cancelled']

const toNumber = (value) => (value === undefined || value === '' ? undefined : Number(value))

class BookingQuery {
  constructor({ page = 1, limit = 10, status, roomId }) {
    this._validatePayload({ page, limit, status, roomId })

    this.page = page
    this.limit = limit
    this.filters = {}

    if (status !== undefined) this.filters.status = status
    if (roomId !== undefined) this.filters.roomId = roomId
  }

  static fromQueryString({ page, limit, status, roomId }) {
    return new BookingQuery({
      page: toNumber(page),
      limit: toNumber(limit),
      status: status === '' ? undefined : status,
      roomId: roomId === '' ? undefined : roomId,
    })
  }

  _validatePayload({ page, limit, status, roomId }) {
    if (!Number.isInteger(page) || page < 1) {
      throw new Error('BOOKING_QUERY.INVALID_PAGE')
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      throw new Error('BOOKING_QUERY.INVALID_LIMIT')
    }

    if (status !== undefined && !VALID_STATUSES.includes(status)) {
      throw new Error('BOOKING_QUERY.INVALID_STATUS')
    }

    if (roomId !== undefined && !(typeof roomId === 'string' && UUID_REGEX.test(roomId))) {
      throw new Error('BOOKING_QUERY.INVALID_ROOM_ID')
    }
  }
}

export default BookingQuery