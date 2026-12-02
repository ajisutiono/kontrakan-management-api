import { randomUUID } from 'crypto'
import BookingRepository from '../../Domains/bookings/BookingRepository.js'
import InvariantError from '../../Commons/exceptions/InvariantError.js'
import NotFoundError from '../../Commons/exceptions/NotFoundError.js'

class BookingRepositoryPostgres extends BookingRepository {
  /* istanbul ignore next */
  constructor({ pool, idGenerator = randomUUID }) {
    super()
    this._pool = pool
    this._idGenerator = idGenerator
  }

  async addBooking(booking) {
    const { room_id, tenant_id, start_date } = booking
    const id = this._idGenerator()

    const query = {
      text: `WITH booked_room AS (
              UPDATE rooms
              SET status = 'booked', updated_at = NOW()
              WHERE id = $2::uuid AND status = 'available'
              RETURNING id
            )
      
             INSERT INTO bookings (id, room_id, tenant_id, start_date)
             SELECT $1::uuid, booked_room.id, $3::uuid, $4::date
             FROM booked_room
             RETURNING id, room_id, tenant_id, start_date, status`,
      values: [id, room_id, tenant_id, start_date],
    }

    const result = await this._pool.query(query)
    if (!result.rows[0]) {
      throw new InvariantError('Ruangan ini tidak tersedia')
    }

    const row = result.rows[0]

    return {
      ...row,
      start_date: row.start_date.toLocaleDateString('en-CA'),
    }
  }


  async getBookings({ filters = {}, page = 1, limit = 10 }) {
    const { tenantId, ownerId, status, roomId } = filters

    const conditions = []
    const values = []

    if (tenantId) {
      values.push(tenantId)
      conditions.push(`b.tenant_id = $${values.length}`)
    }

    if (ownerId) {
      values.push(ownerId)
      conditions.push(`r.owner_id = $${values.length}`)
    }

    if (status) {
      values.push(status)
      conditions.push(`b.status = $${values.length}`)
    }

    if (roomId) {
      values.push(roomId)
      conditions.push(`b.room_id = $${values.length}`)
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(' AND ')}`
      : ''

    const offset = (page - 1) * limit

    const result = await this._pool.query({
      text: `SELECT
              b.id,
              b.start_date,
              b.status,
              b.tenant_id,
              u.name AS tenant_name,
              r.id AS room_id,
              r.room_number,
              r.type,
              r.price
           FROM bookings b
           JOIN rooms r ON b.room_id = r.id
           JOIN users u ON b.tenant_id = u.id
           ${whereClause}
           ORDER BY b.created_at DESC
           LIMIT $${values.length + 1}
           OFFSET $${values.length + 2}`,
      values: [...values, limit, offset],
    })

    const countResult = await this._pool.query({
      text: `SELECT COUNT(*)
             FROM bookings b
             JOIN rooms r ON b.room_id = r.id
             ${whereClause}`,
      values,
    })

    const total = Number(countResult.rows[0].count)

    return {
      data: result.rows.map((row) => ({
        ...row,
        price: Number(row.price),
        start_date: row.start_date.toLocaleDateString('en-CA'),
      })),
      page,
      limit,
      total,
      totalPages: total > 0 ? Math.ceil(total / limit) : 0,
    }
  }

  async getBookingById(bookingId) {
    const query = {
      text: `SELECT 
              b.id,
              b.room_id,
              b.tenant_id,
              r.owner_id,
              b.start_date,
              b.status
            FROM bookings b
            JOIN rooms r ON b.room_id = r.id
            WHERE b.id = $1`,
      values: [bookingId],
    }

    const result = await this._pool.query(query)
    if(!result.rows[0]) {
      throw new NotFoundError('Booking tidak ditemukan')
    }

    const row = result.rows[0]

    return {
      ...row,
      start_date:  row.start_date.toLocaleDateString('en-CA'),
    }
  }

  async cancelBookingById(bookingId) {
    const query = {
      text: `WITH cancelled_booking AS (
              UPDATE bookings
              SET status = 'cancelled', updated_at = NOW()
              WHERE id = $1::uuid AND status = 'active'
              RETURNING id, room_id, tenant_id, start_date, status),
            freed_room AS (
              UPDATE rooms
              SET status = 'available', updated_at = NOW()
              WHERE id IN (SELECT room_id FROM cancelled_booking)
              RETURNING id)
            SELECT id, room_id, tenant_id, start_date, status
            FROM cancelled_booking
            `,
      values: [bookingId]
    }

    const result = await this._pool.query(query)
    const row = result.rows[0]

    if (!row) {
      throw new InvariantError('Booking ini sudah dibatalkan atau tidak ditemukan')
    }

    return {
      ...row,
      start_date: row.start_date.toLocaleDateString('en-CA'),
    }
  }

}

export default BookingRepositoryPostgres