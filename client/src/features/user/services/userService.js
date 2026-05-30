import http from "../../../libs/http";
import { changePasswordApi } from "../../../services/api";

export const fetchUsers = () => http.get("/v1/api/user");

export const changePassword = (oldPassword, newPassword) => changePasswordApi(oldPassword, newPassword);
