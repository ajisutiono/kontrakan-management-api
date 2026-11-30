import { describe, expect, it, vi } from 'vitest'

import BookingRepository from '../../../Domains/bookings/BookingRepository'
import CancelBookingUseCase from '../CancelBookingUseCase'
import NotFoundError from '../../../Commons/exceptions/NotFoundError'

describe('cancelBookingUseCase', () => {
  /*
   
    5. InvariantError saat booking sudah cancelled
    6. sukses: tenant membatalkan booking miliknya
    7. sukses: owner membatalkan booking di kamarnya
    */
  const activeBooking = {
    id: 'booking-123',
    tenant_id: 'tenant-123',
    owner_id: 'owner-123',
    status: 'active',
  }

  it('should throw NotFoundError when booking not found', async () => {
    const mockBookingRepository = new BookingRepository()
    mockBookingRepository.getBookingById = vi.fn()
      .mockRejectedValue(new NotFoundError('Booking tidak ditemukan'))

    const cancelBookingUseCase = new CancelBookingUseCase({
      bookingRepository: mockBookingRepository,
    })

    await expect(cancelBookingUseCase.execute({
      bookingId: 'booking-123',
      userId: 'tenant-123',
      role: 'tenant',
    })).rejects.toThrow(NotFoundError)
  })

  it('should throw AuthorizationError when role is neither tenant nor owner', async() => {
    const mockBookingRepository = new BookingRepository()
    mockBookingRepository.getBookingById = vi.fn().mockResolvedValue(activeBooking)
    mockBookingRepository.cancelBookingById = vi.fn()

    const cancelBookingUseCase = new CancelBookingUseCase({
      bookingRepository: mockBookingRepository,
    })

    await expect(cancelBookingUseCase.execute({
      bookingId: 'booking-123',
      userId: 'tenant-123',
      role: 'guest',
    })).rejects.toThrow('Anda tidak memiliki akses untuk membatalkan booking ini')

    expect(mockBookingRepository.cancelBookingById).not.toHaveBeenCalled()
  })

  it('should throw AuthorizationError when tenant is not the owner of booking', async() => {
    const mockBookingRepository = new BookingRepository()
    mockBookingRepository.getBookingById = vi.fn().mockResolvedValue(activeBooking)
    mockBookingRepository.cancelBookingById = vi.fn()

    const cancelBookingUseCase = new CancelBookingUseCase({
      bookingRepository: mockBookingRepository,
    })

    await expect(cancelBookingUseCase.execute({
      bookingId: 'booking-123',
      userId: 'tenant-456',
      role: 'tenant',
    })).rejects.toThrow('Anda tidak memiliki akses untuk membatalkan booking ini')

    expect(mockBookingRepository.cancelBookingById).not.toHaveBeenCalled()
  })

  it('should throw AuthorizationError when owner is not the owner of booking', async() => {
    const mockBookingRepository = new BookingRepository()
    mockBookingRepository.getBookingById = vi.fn().mockResolvedValue(activeBooking)
    mockBookingRepository.cancelBookingById = vi.fn()

    const cancelBookingUseCase = new CancelBookingUseCase({
      bookingRepository: mockBookingRepository,
    })

    await expect(cancelBookingUseCase.execute({
      bookingId: 'booking-123',
      userId: 'owner-456',
      role: 'owner',
    })).rejects.toThrow('Anda tidak memiliki akses untuk membatalkan booking ini')

    expect(mockBookingRepository.cancelBookingById).not.toHaveBeenCalled()
  })

  it('should throw InvariantError when booking is already cancelled', async() => {
    const mockBookingRepository = new BookingRepository()
    mockBookingRepository.getBookingById = vi.fn().mockResolvedValue({
      ...activeBooking, status: 'cancelled'
    })

    mockBookingRepository.cancelBookingById = vi.fn()

    const cancelBookingUseCase = new CancelBookingUseCase({
      bookingRepository: mockBookingRepository,
    })

    await expect(cancelBookingUseCase.execute({
      bookingId: 'booking-123',
      userId: 'tenant-123',
      role: 'tenant',
    })).rejects.toThrow('Booking ini sudah dibatalkan')

    expect(mockBookingRepository.cancelBookingById).not.toHaveBeenCalled()
  })

  it('should throw AuthorizationError, not InvariantError, when a non-owner cancels an already cancelled booking', async () => {
    const mockBookingRepository = new BookingRepository()
    mockBookingRepository.getBookingById = vi.fn().mockResolvedValue({
      ...activeBooking, status: 'cancelled',
    })
    mockBookingRepository.cancelBookingById = vi.fn()

    const cancelBookingUseCase = new CancelBookingUseCase({
      bookingRepository: mockBookingRepository,
    })

    await expect(cancelBookingUseCase.execute({
      bookingId: 'booking-123',
      userId: 'tenant-456',
      role: 'tenant',
    })).rejects.toThrow('Anda tidak memiliki akses untuk membatalkan booking ini')

    expect(mockBookingRepository.cancelBookingById).not.toHaveBeenCalled()
  })

  it('should orchestrate cancel booking action correctly for tenant', async() => {
    const cancelBooking = {...activeBooking, status: 'cancelled'}

    const mockBookingRepository = new BookingRepository()
    mockBookingRepository.getBookingById = vi.fn().mockResolvedValue(activeBooking)
    mockBookingRepository.cancelBookingById = vi.fn().mockResolvedValue(cancelBooking)

    const cancelBookingUseCase = new CancelBookingUseCase({
      bookingRepository: mockBookingRepository
    })

    const result = await cancelBookingUseCase.execute({
      bookingId: 'booking-123',
      userId: 'tenant-123',
      role: 'tenant'
    })

    expect(mockBookingRepository.getBookingById).toHaveBeenCalledWith('booking-123')
    expect(mockBookingRepository.cancelBookingById).toHaveBeenCalledWith('booking-123')
    expect(result).toEqual(cancelBooking)
  })

  it('should orchestrate cancel booking action correctly for owner', async() => {
    const cancelBooking = {...activeBooking, status: 'cancelled'}

    const mockBookingRepository = new BookingRepository()
    mockBookingRepository.getBookingById = vi.fn().mockResolvedValue(activeBooking)
    mockBookingRepository.cancelBookingById = vi.fn().mockResolvedValue(cancelBooking)

    const cancelBookingUseCase = new CancelBookingUseCase({
      bookingRepository: mockBookingRepository
    })

    const result = await cancelBookingUseCase.execute({
      bookingId: 'booking-123',
      userId: 'owner-123',
      role: 'owner'
    })

    expect(mockBookingRepository.getBookingById).toHaveBeenCalledWith('booking-123')
    expect(mockBookingRepository.cancelBookingById).toHaveBeenCalledWith('booking-123')
    expect(result).toEqual(cancelBooking)
  })
})