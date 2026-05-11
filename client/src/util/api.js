import axios from './axios.customize';
const createUserApi = (name, email, password) => {
return axios.post("/v1/api/register", { name, email, password });
}
const loginApi = (email, password) => {
return axios.post("/v1/api/login", { email, password });
}
const forgotPasswordApi = (email) => {
return axios.post("/v1/api/forgot-password", { email });
}
const resetPasswordApi = (token, newPassword) => {
return axios.post("/v1/api/reset-password", { token, newPassword });
}
export { createUserApi, loginApi, forgotPasswordApi, resetPasswordApi };