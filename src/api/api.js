// import axios from "axios";

// const api = axios.create({
//   baseURL: "https://jsonplaceholder.typicode.com"
// });

// export const getPosts = () => api.get("/posts");

// export default api;



import axios from "axios";

// Base URL (change later if you have backend)
const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com"
});

// ✅ GET users
export const getUsers = () => API.get("/users");

// ✅ GET single user
export const getUserById = (id) => API.get(`/users/${id}`);

// ✅ POST (example)
export const createUser = (data) => API.post("/users", data);