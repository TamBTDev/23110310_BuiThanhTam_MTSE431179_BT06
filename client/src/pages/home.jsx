import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/home.css'

function Home() {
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

  const handleLogout = () => {
    if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
      localStorage.removeItem('access_token')
      localStorage.removeItem('user')
      navigate('/login')
    }
  }

  if (!user) {
    return <div>Đang tải...</div>
  }

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="navbar-content">
          <h2>My App</h2>
          <div className="user-section">
            <span>Xin chào, <strong>{user.name}</strong></span>
            <button onClick={handleLogout} className="logout-btn">
              Đăng Xuất
            </button>
          </div>
        </div>
      </nav>

      <div className="home-content">
        <div className="welcome-box">
          <h1>Chào mừng, {user.name}! 👋</h1>
          <div className="user-info">
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Vai trò:</strong> {user.role || 'User'}</p>
          </div>
          
          <div className="features">
            <h3>Các tính năng khả dụng:</h3>
            <ul>
              <li>Đăng nhập / Đăng ký tài khoản</li>
              <li>Quên mật khẩu / Đặt lại mật khẩu</li>
              <li>Xem thông tin tài khoản</li>
              <li>Cửa hàng bán hàng trực tuyến</li>
              <li>Đăng xuất an toàn</li>
            </ul>
          </div>

          <div className="actions">
            {/* Button vào Store */}
            <button onClick={() => navigate('/store')} className="action-btn" style={{ backgroundColor: '#ef4444' }}>
              🛍️ Vào Cửa Hàng
            </button>

            {/* User thường */}
            {user.role === 'USER' && (
              <button onClick={() => navigate('/profile')} className="action-btn">
                👤 Xem Hồ Sơ Cá Nhân
              </button>
            )}
            
            {/* Admin */}
            {user.role === 'ADMIN' && (
              <>
                <button onClick={() => navigate('/profile')} className="action-btn">
                  Xem Hồ Sơ Cá Nhân
                </button>
                <button onClick={() => navigate('/users')} className="action-btn admin-btn">
                  Quản Lý Users (Admin)
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
