import { createUserApi, forgotPasswordApi, loginApi, resetPasswordApi } from "../../../services/api";

export const login = (email, password) => loginApi(email, password);

export const register = (name, email, password) => createUserApi(name, email, password);

export const forgotPassword = (email) => forgotPasswordApi(email);

export const resetPassword = (token, newPassword) => resetPasswordApi(token, newPassword);
