import InvariantError from './InvariantError.js'
import AuthenticationError from './AuthenticationError.js'

const DomainErrorTranslator = {
  _errorMap: {
    // RegisterUser errors
    'REGISTER_USER.NOT_CONTAIN_NEEDED_PROPERTY': new InvariantError('tidak dapat membuat user baru karena properti yang dibutuhkan tidak ada'),
    'REGISTER_USER.NOT_MEET_DATA_TYPE_SPECIFICATION': new InvariantError('tidak dapat membuat user baru karena tipe data tidak sesuai'),
    'REGISTER_USER.NAME_TOO_LONG': new InvariantError('tidak dapat membuat user baru karena nama terlalu panjang'),
    'REGISTER_USER.EMAIL_TOO_LONG': new InvariantError('tidak dapat membuat user baru karena email terlalu panjang'),
    'REGISTER_USER.PASSWORD_BELOW_MINIMUM_LENGTH': new InvariantError('tidak dapat membuat user baru karena password terlalu pendek'),
    'REGISTER_USER.INVALID_EMAIL': new InvariantError('tidak dapat membuat user baru karena format email tidak valid'),
    'REGISTER_USER.INVALID_ROLE': new InvariantError('tidak dapat membuat user baru karena role tidak valid'),
    'REGISTER_USER.NAME_CONTAIN_RESTRICTED_CHARACTER': new InvariantError('tidak dapat membuat user baru karena nama mengandung karakter terlarang'),

    // RegexPasswordValidator errors
    'REGEX_PASSWORD_VALIDATOR.MISSING_UPPERCASE': new InvariantError('tidak dapat membuat user baru karena password harus mengandung huruf besar'),
    'REGEX_PASSWORD_VALIDATOR.MISSING_NUMBER': new InvariantError('tidak dapat membuat user baru karena password harus mengandung angka'),
    'REGEX_PASSWORD_VALIDATOR.MISSING_SYMBOL': new InvariantError('tidak dapat membuat user baru karena password harus mengandung simbol'),

    // LoginUser errors
    'LOGIN_USER.NOT_CONTAIN_NEEDED_PROPERTY': new InvariantError('harus memasukkan email dan password'),
    'LOGIN_USER.NOT_MEET_DATA_TYPE_SPECIFICATION': new InvariantError('email dan password harus string'),
    'BCRYPT_PASSWORD_HASH.PASSWORD_NOT_MATCH': new AuthenticationError('email atau password salah'),

    // Authentication errors
    'REFRESH_AUTHENTICATION.NOT_CONTAIN_NEEDED_PROPERTY': new InvariantError('property yang dibutuhkan tidak ada'),
    'REFRESH_AUTHENTICATION.NOT_MEET_DATA_TYPE_SPECIFICATION': new InvariantError('harus memasukkan tipe data yang sesuai'),
    'DELETE_AUTHENTICATION.NOT_CONTAIN_NEEDED_PROPERTY': new InvariantError('property yang dibutuhkan tidak ada'),
    'DELETE_AUTHENTICATION.NOT_MEET_DATA_TYPE_SPECIFICATION': new InvariantError('harus memasukkan tipe data yang sesuai'),

    // RegisterRoom errors
    'REGISTER_ROOM.NOT_CONTAIN_NEEDED_PROPERTY': new InvariantError('tidak dapat membuat kamar baru karena properti yang dibutuhkan tidak ada'),
    'REGISTER_ROOM.NOT_MEET_DATA_TYPE_SPECIFICATION': new InvariantError('tidak dapat membuat kamar baru karena tipe data tidak sesuai'),
    'REGISTER_ROOM.ROOM_NUMBER_TOO_LONG': new InvariantError('tidak dapat membuat kamar baru karena nomor kamar terlalu panjang'),
    'REGISTER_ROOM.TYPE_TOO_LONG': new InvariantError('tidak dapat membuat kamar baru karena type terlalu panjang'),
    'REGISTER_ROOM.INVALID_PRICE': new InvariantError('tidak dapat membuat kamar baru karena harga harus berupa angka minimal 0'),
    'REGISTER_ROOM.INVALID_FACILITIES': new InvariantError('tidak dapat membuat kamar baru karena fasilitas harus berupa daftar teks tidak kosong, maksimal 20 item dan 50 karakter per item'),

    // UpdateRoom errors
    'UPDATE_ROOM.NEED_AT_LEAST_ONE_PROPERTY': new InvariantError('tidak dapat mengupdate kamar karena tidak ada properti yang dikirim'),
    'UPDATE_ROOM.NOT_MEET_DATA_TYPE_SPECIFICATION': new InvariantError('tidak dapat mengupdate kamar karena tipe data tidak sesuai'),
    'UPDATE_ROOM.INVALID_STATUS': new InvariantError('tidak dapat mengupdate kamar karena status tidak valid'),
    'UPDATE_ROOM.ROOM_NUMBER_TOO_LONG': new InvariantError('tidak dapat mengupdate kamar karena nomor kamar terlalu panjang'),
    'UPDATE_ROOM.TYPE_TOO_LONG': new InvariantError('tidak dapat mengupdate kamar karena type terlalu panjang'),
    'UPDATE_ROOM.INVALID_PRICE': new InvariantError('tidak dapat mengupdate kamar karena harga harus berupa angka minimal 0'),
    'UPDATE_ROOM.INVALID_FACILITIES': new InvariantError('tidak dapat mengupdate kamar karena fasilitas harus berupa daftar teks tidak kosong, maksimal 20 item dan 50 karakter per item'),

    // RegisterBooking errors
    'REGISTER_BOOKING.NOT_CONTAIN_NEEDED_PROPERTY': new InvariantError('tidak dapat membuat booking karena properti yang dibutuhkan tidak ada'),
    'REGISTER_BOOKING.NOT_MEET_DATA_TYPE_SPECIFICATION': new InvariantError('tidak dapat membuat booking karena tipe data tidak sesuai'),
    'REGISTER_BOOKING.INVALID_START_DATE': new InvariantError('tidak dapat membuat booking karena format tanggal tidak valid'),
    'REGISTER_BOOKING.INVALID_ROOM_ID': new InvariantError('tidak dapat membuat booking karena id kamar harus berupa UUID yang valid'),

    // BookingId errors
    'BOOKING_ID.INVALID_UUID': new InvariantError('id booking harus berupa UUID yang valid'),


    // BookingQuery errors
    'BOOKING_QUERY.INVALID_PAGE': new InvariantError('tidak dapat mengambil daftar booking karena page harus bilangan bulat minimal 1'),
    'BOOKING_QUERY.INVALID_LIMIT': new InvariantError('tidak dapat mengambil daftar booking karena limit harus bilangan bulat antara 1 dan 100'),
    'BOOKING_QUERY.INVALID_STATUS': new InvariantError('tidak dapat mengambil daftar booking karena status harus active atau cancelled'),
    'BOOKING_QUERY.INVALID_ROOM_ID': new InvariantError('tidak dapat mengambil daftar booking karena roomId harus berupa UUID yang valid'),

    // RoomQuery errors
    'ROOM_QUERY.INVALID_PAGE': new InvariantError('tidak dapat mengambil daftar kamar karena page harus bilangan bulat minimal 1'),
    'ROOM_QUERY.INVALID_LIMIT': new InvariantError('tidak dapat mengambil daftar kamar karena limit harus bilangan bulat antara 1 dan 100'),
    'ROOM_QUERY.INVALID_OWNER_ID': new InvariantError('tidak dapat mengambil daftar kamar karena ownerId harus berupa UUID yang valid'),
    'ROOM_QUERY.INVALID_PRICE': new InvariantError('tidak dapat mengambil daftar kamar karena minPrice dan maxPrice harus berupa angka minimal 0'),

    // RoomId errors
    'ROOM_ID.INVALID_UUID': new InvariantError('id kamar harus berupa UUID yang valid'),
  },

  translate(error) {
    return this._errorMap[error.message] ?? error
  },
}

export default DomainErrorTranslator