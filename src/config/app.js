export const BASE_URL = "http://localhost:5000"; // your backend server

export const API = {
  LOGIN: `${BASE_URL}/api/auth/login`,
  SIGNUP: `${BASE_URL}/api/auth/signup`,
  TRAINS: `${BASE_URL}/api/trains`,
  TRAIN_BY_ID: (id) => `${BASE_URL}/api/trains/${id}`,
  BOOKINGS: `${BASE_URL}/api/bookings`,
  USER_PROFILE: `${BASE_URL}/api/user/profile`
};
