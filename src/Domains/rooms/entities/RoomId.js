const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

class RoomId {
  constructor(id) {
    if (typeof id !== 'string' || !UUID_REGEX.test(id)) {
      throw new Error('ROOM_ID.INVALID_UUID')
    }

    this.value = id
  }
}

export default RoomId