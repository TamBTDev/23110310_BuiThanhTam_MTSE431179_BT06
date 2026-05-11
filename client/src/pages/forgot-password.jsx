import { useState } from 'react'
import { Link } from 'react-router-dom'
import { forgotPasswordApi } from '../util/api'
import '../styles/auth.css'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const res = await forgotPasswordApi(email)
      
      if (res?.EC === 0) {
        setSuccess('Kiểm tra Terminal Backend để lấy link reset password!')
        setEmail('')
      } else {
        setError(res?.EM || 'Yêu cầu thất bại')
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
        <h1>Quên Mật Khẩu</h1>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <p>Nhập email của bạn để nhận link reset mật khẩu</p>
          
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

          <button type="submit" disabled={loading} className="btn-submit">
            {loading ? 'Đang xử lý...' : 'Gửi Yêu Cầu'}
          </button>
        </form>

        <div className="auth-links">
          <Link to="/login" className="link">Quay lại đăng nhập</Link>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword