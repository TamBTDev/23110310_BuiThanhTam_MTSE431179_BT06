import http from "../../../libs/http";

export const fetchUsers = () => http.get("/v1/api/user");
