const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const isInvalidPrice = (value) =>
  value !== undefined && !(Number.isFinite(value) && value >= 0)

class RoomQuery {
  constructor({ page = 1, limit = 10, ownerId, minPrice, maxPrice }) {
    this._validatePayload({ page, limit, ownerId, minPrice, maxPrice })

    this.page = page
    this.limit = limit
    this.filters = {}

    if (ownerId !== undefined) this.filters.ownerId = ownerId
    if (minPrice !== undefined) this.filters.minPrice = minPrice
    if (maxPrice !== undefined) this.filters.maxPrice = maxPrice
  }

  static fromQueryString({ page, limit, ownerId, minPrice, maxPrice }) {
    const toNumber = (value) => (value === undefined ? undefined : Number(value))

    return new RoomQuery({
      page: toNumber(page),
      limit: toNumber(limit),
      ownerId,
      minPrice: toNumber(minPrice),
      maxPrice: toNumber(maxPrice),
    })
  }

  _validatePayload({ page, limit, ownerId, minPrice, maxPrice }) {
    if (!Number.isInteger(page) || page < 1) {
      throw new Error('ROOM_QUERY.INVALID_PAGE')
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      throw new Error('ROOM_QUERY.INVALID_LIMIT')
    }

    if (ownerId !== undefined && (typeof ownerId !== 'string' || !UUID_REGEX.test(ownerId))) {
      throw new Error('ROOM_QUERY.INVALID_OWNER_ID')
    }

    if (isInvalidPrice(minPrice) || isInvalidPrice(maxPrice)) {
      throw new Error('ROOM_QUERY.INVALID_PRICE')
    }
  }
}

export default RoomQuery