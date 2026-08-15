import axios from "axios";

const USER_API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/user';

const userApi = axios.create({
  baseURL: USER_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


userApi.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const userApiService = {

    getAllUsers: () => userApi.get('/users'),

    createUser: (user) => userApi.post('./addUser', user),

    updateUser: (id, user) => userApi.put(`${id}`, user),

    deleteUser: (id) => userApi.delete(`${id}`),

    resetPassowrd: (userId, userPassword) => userApi.patch(`${userId}/${userPassword}`),

    validateUser: (userName, userPassword) => userApi.get(`${userName}/${userPassword}`),

}

export default userApi;