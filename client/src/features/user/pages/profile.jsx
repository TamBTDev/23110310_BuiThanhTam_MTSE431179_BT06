import { useNavigate } from "react-router-dom";
import { useProfile } from "../hooks/useProfile";
import "../../../styles/profile.css";

function Profile() {
  const navigate = useNavigate();
  const { user, checking } = useProfile();

  if (checking || !user) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <button onClick={() => navigate("/")} className="back-btn">
          ← Quay lại Home
        </button>
        <h1>Hồ sơ cá nhân</h1>
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-avatar">
            <span>{user.name.charAt(0).toUpperCase()}</span>
          </div>

          <div className="profile-info">
            <h2>{user.name}</h2>
            <p className="email">{user.email}</p>

            <div className="info-grid">
              <div className="info-item">
                <label>Vai trò:</label>
                <span className="role-badge">
                  {user.role === "ADMIN" ? "Admin" : "User"}
                </span>
              </div>

              <div className="info-item">
                <label>Trạng thái:</label>
                <span className="status-badge active">Hoạt động</span>
              </div>
            </div>

            <div className="profile-actions">
              <button className="btn-primary" disabled>
                Đổi mật khẩu (Sắp có)
              </button>
              <button className="btn-secondary" disabled>
                Chỉnh sửa thông tin (Sắp có)
              </button>
            </div>
          </div>
        </div>

        <div className="profile-stats">
          <h3>Thông tin thêm</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Quyền truy cập:</span>
              <span className="stat-value">
                {user.role === "ADMIN" ? "Quản trị viên" : "Người dùng thường"}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Trạng thái tài khoản:</span>
              <span className="stat-value">Kích hoạt</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
