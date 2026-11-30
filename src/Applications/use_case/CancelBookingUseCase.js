import InvariantError from '../../Commons/exceptions/InvariantError.js'
import AuthorizationError from '../../Commons/exceptions/AuthorizationError.js'

class CancelBookingUseCase {
  constructor({ bookingRepository }) {
    this._bookingRepository = bookingRepository
  }

  async execute({ bookingId, userId, role }) {
    const booking = await this._bookingRepository.getBookingById(bookingId)

    const isBookingTenant = role === 'tenant' && booking.tenant_id === userId
    const isRoomOwner = role === 'owner' && booking.owner_id === userId

    if (!isBookingTenant && !isRoomOwner) {
      throw new AuthorizationError('Anda tidak memiliki akses untuk membatalkan booking ini')
    }

    if (booking.status === 'cancelled') {
      throw new InvariantError('Booking ini sudah dibatalkan')
    }

    return await this._bookingRepository.cancelBookingById(bookingId)
  }
}

export default CancelBookingUseCase