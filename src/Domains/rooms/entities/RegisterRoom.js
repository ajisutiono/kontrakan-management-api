class RegisterRoom {
  constructor(payload) {
    this._validatePayload(payload)

    const { owner_id, room_number, type, price, facilities } = payload
    this.owner_id = owner_id
    this.room_number = room_number
    this.type = type
    this.price = price
    this.facilities = facilities
  }

  _validatePayload({ owner_id, room_number, type, price, facilities }) {
    if(!room_number || !type || price === undefined) {
      throw new Error('REGISTER_ROOM.NOT_CONTAIN_NEEDED_PROPERTY')
    }

    if(typeof owner_id !== 'string'
        || typeof room_number !== 'string'
        || typeof type !== 'string'
        || typeof price !== 'number'
        || ((facilities !== undefined && !Array.isArray(facilities)))
    ) {
      throw new Error('REGISTER_ROOM.NOT_MEET_DATA_TYPE_SPECIFICATION')
    }

    if(room_number.length > 10) {
      throw new Error('REGISTER_ROOM.ROOM_NUMBER_TOO_LONG')
    }

    if(type.length > 50) {
      throw new Error('REGISTER_ROOM.TYPE_TOO_LONG')
    }

    if(!Number.isFinite(price) || price < 0) {
      throw new Error('REGISTER_ROOM.INVALID_PRICE')
    }

    if(facilities !== undefined) {
      const isInvalidFacility = (item) =>
        typeof item !== 'string' || item.trim() === '' || item.length > 50

      if(facilities.length > 20 || facilities.some(isInvalidFacility)) {
        throw new Error('REGISTER_ROOM.INVALID_FACILITIES')
      }
    }
  }
}

export default RegisterRoom