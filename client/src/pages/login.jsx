import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginApi } from '../util/api'
import '../styles/auth.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await loginApi(email, password)
      
      if (res?.EC === 0) {
        // Lưu token vào localStorage
        localStorage.setItem('access_token', res.access_token)
        localStorage.setItem('user', JSON.stringify(res.user))
        
        // Chuyển hướng đến trang chính
        navigate('/')
      } else {
        setError(res?.EM || 'Đăng nhập thất bại')
      }
    } catch (err) {
      setError('Lỗi kết nối server')
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Đăng Nhập</h1>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Nhập email"
            />
          </div>

          <div className="form-group">
            <label>Mật khẩu:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Nhập mật khẩu"
            />
          </div>

          <button type="submit" disabled={loading} className="btn-submit">
            {loading ? 'Đang xử lý...' : 'Đăng Nhập'}
          </button>
        </form>

        <div className="auth-links">
          <Link to="/forgot-password" className="link">Quên mật khẩu?</Link>
          <span>|</span>
          <Link to="/register" className="link">Đăng ký tài khoản</Link>
        </div>
      </div>
    </div>
  )
}

export default Login
