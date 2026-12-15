import asyncHandler from '../../../../../Commons/utils/asyncHandler.js'
import RoomQuery from '../../../../../Domains/rooms/entities/RoomQuery.js'

class MyRoomsController {
  constructor(container) {
    this._container = container
  }

  getMyRooms = asyncHandler(async (req, res) => {
    const { status, ...query } = req.query

    const { page, limit, filters } = RoomQuery.fromQueryString({ ...query, ownerId: undefined })

    if (status) filters.status = status

    const getMyRoomUseCase = this._container.resolve('getMyRoomUseCase')

    const result = await getMyRoomUseCase.execute({
      ownerId: req.user.id,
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
        }
      }
    })
  })
}

export default MyRoomsController