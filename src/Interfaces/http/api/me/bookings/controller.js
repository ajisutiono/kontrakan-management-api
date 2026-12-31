import asyncHandler from '../../../../../Commons/utils/asyncHandler.js'
import BookingQuery from '../../../../../Domains/bookings/entities/BookingQuery.js'

class MyBookingsController {
  constructor(container) {
    this._container = container
  }

  getMyBookings = asyncHandler(async (req, res) => {
    const { page, limit, filters } = BookingQuery.fromQueryString(req.query)

    const getMyBookingsUseCase = this._container.resolve('getMyBookingsUseCase')

    const result = await getMyBookingsUseCase.execute({
      userId: req.user.id,
      userRole: req.user.role,
      filters,
      page,
      limit,
    })

    res.json({
      status: 'success',
      data: result.data,
      meta: {
        pagination: {
          page: result.page,
          limit: result.limit,
          total: result.total,
          totalPages: result.totalPages,
        },
      },
    })
  })
}

export default MyBookingsController