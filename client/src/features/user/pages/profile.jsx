import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProfile } from "../hooks/useProfile";
import { changePassword } from "../services/userService";
import "../../../styles/profile.css";

function Profile() {
  const navigate = useNavigate();
  const { user, checking } = useProfile();

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loadingChangePw, setLoadingChangePw] = useState(false);
  const [errorPw, setErrorPw] = useState("");
  const [successPw, setSuccessPw] = useState("");

  if (checking || !user) {
    return <div className="loading">Đang tải...</div>;
  }

  const handleChangePasswordSubmit = async (e) => {
    e.preventDefault();
    setErrorPw("");
    setSuccessPw("");

    if (newPassword !== confirmPassword) {
      return setErrorPw("Mật khẩu mới không khớp!");
    }

    if (newPassword.length < 6) {
      return setErrorPw("Mật khẩu mới phải có ít nhất 6 ký tự!");
    }

    try {
      setLoadingChangePw(true);
      const res = await changePassword(oldPassword, newPassword);
      if (res.EC === 0) {
        setSuccessPw(res.EM || "Đổi mật khẩu thành công!");
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setTimeout(() => setShowPasswordModal(false), 2000);
      } else {
        setErrorPw(res.EM || "Có lỗi xảy ra");
      }
    } catch (err) {
      setErrorPw(err?.EM || "Lỗi kết nối");
    } finally {
      setLoadingChangePw(false);
    }
  };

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
              <button 
                className="btn-primary" 
                onClick={() => setShowPasswordModal(true)}
              >
                Đổi mật khẩu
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

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Đổi mật khẩu</h3>
            <form onSubmit={handleChangePasswordSubmit} className="password-form">
              {errorPw && <div className="error-message">{errorPw}</div>}
              {successPw && <div className="success-message">{successPw}</div>}
              
              <div className="form-group">
                <label>Mật khẩu cũ</label>
                <input 
                  type="password" 
                  value={oldPassword} 
                  onChange={(e) => setOldPassword(e.target.value)} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Mật khẩu mới</label>
                <input 
                  type="password" 
                  value={newPassword} 
                  onChange={(e) => setNewPassword(e.target.value)} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Xác nhận mật khẩu mới</label>
                <input 
                  type="password" 
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                  required 
                />
              </div>
              <div className="modal-actions">
                <button 
                  type="button" 
                  className="btn-secondary" 
                  onClick={() => setShowPasswordModal(false)}
                >
                  Hủy
                </button>
                <button 
                  type="submit" 
                  className="btn-primary" 
                  disabled={loadingChangePw}
                >
                  {loadingChangePw ? "Đang xử lý..." : "Xác nhận"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
