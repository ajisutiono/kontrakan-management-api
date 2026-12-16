import asyncHandler from '../../../../Commons/utils/asyncHandler.js'
import BookingId from '../../../../Domains/bookings/entities/BookingId.js'

class BookingsController {
  constructor(container) {
    this._container = container
  }

  postBooking = asyncHandler(async (req, res) => {
    const addBookingUseCase = this._container.resolve('addBookingUseCase')
    const registeredBooking = await addBookingUseCase.execute({
      ...req.body,
      tenant_id: req.user.id,
      role: req.user.role,
    })

    res.status(201).json({
      status: 'success',
      data: registeredBooking
    })
  })

  cancelBooking = asyncHandler(async (req, res) => {
    const cancelledBookingUseCase = this._container.resolve('cancelBookingUseCase')
    const { value: bookingId } = new BookingId(req.params.id)
    const userId = req.user.id
    const role = req.user.role

    const cancelBooking = await cancelledBookingUseCase.execute({
      bookingId,
      userId,
      role
    })

    res.status(200).json({
      status: 'success',
      data: cancelBooking
    })
  })
}

export default BookingsController