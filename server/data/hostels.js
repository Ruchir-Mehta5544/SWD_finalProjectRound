const HOSTELS = [
    "Valmiki",
    "Vishwakarma",
    "Vyas",
    "Ram",
    "Krishna",
    "Shankar",
    "Budh",
    "Gandhi",
    "Malaviya",
    "Meera",
    "Ganga"
];

const isValidHostel = (hostel) => HOSTELS.includes(hostel);

const isValidRoomNumber = (roomNumber) => /^[0-3][0-9]{2}$/.test(String(roomNumber));

const normalizeRoomNumber = (roomNumber) => String(roomNumber).padStart(3, "0");

module.exports = {
    HOSTELS,
    isValidHostel,
    isValidRoomNumber,
    normalizeRoomNumber
};
