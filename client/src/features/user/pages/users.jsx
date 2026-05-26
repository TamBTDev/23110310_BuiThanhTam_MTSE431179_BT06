import { useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import "../../../styles/users.css";

function Users() {
  const navigate = useNavigate();
  const { users, loading, error } = useUsers();

  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <div className="users-container">
      <div className="users-header">
        <h1>Danh sách users</h1>
        <button onClick={() => navigate("/")} className="back-btn">
          ← Quay lại
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {users.length === 0 ? (
        <div className="no-users">Không có users</div>
      ) : (
        <div className="users-table">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Tên</th>
                <th>Email</th>
                <th>Vai trò</th>
                <th>Ngày tạo</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.id || index}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`role-badge role-${user.role?.toLowerCase()}`}>
                      {user.role || "User"}
                    </span>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString("vi-VN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Users;
