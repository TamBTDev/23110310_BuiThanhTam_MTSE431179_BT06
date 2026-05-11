import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/profile.css'

function Profile() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    const userData = localStorage.getItem('user')
    
    if (!token || !userData) {
      navigate('/login')
      return
    }
    
    setUser(JSON.parse(userData))
  }, [navigate])

  if (!user) {
    return <div className="loading">Đang tải...</div>
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <button onClick={() => navigate('/')} className="back-btn">
          ← Quay Lại Home
        </button>
        <h1>Hồ Sơ Cá Nhân</h1>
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
                <label>Vai Trò:</label>
                <span className="role-badge">
                  {user.role === 'ADMIN' ? 'Admin' : 'User'}
                </span>
              </div>

              <div className="info-item">
                <label>Trạng Thái:</label>
                <span className="status-badge active">Hoạt Động</span>
              </div>
            </div>

            <div className="profile-actions">
              <button className="btn-primary" disabled>
                Đổi Mật Khẩu (Sắp có)
              </button>
              <button className="btn-secondary" disabled>
                Chỉnh Sửa Thông Tin (Sắp có)
              </button>
            </div>
          </div>
        </div>

        <div className="profile-stats">
          <h3>Thông Tin Thêm</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Quyền Truy Cập:</span>
              <span className="stat-value">
                {user.role === 'ADMIN' ? 'Quản Trị Viên' : 'Người Dùng Thường'}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Trạng Thái Tài Khoản:</span>
              <span className="stat-value">Kích Hoạt</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
