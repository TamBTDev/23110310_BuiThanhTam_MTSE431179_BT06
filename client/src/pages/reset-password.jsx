import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { resetPasswordApi } from '../util/api'
import '../styles/auth.css'

function ResetPassword() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!token) {
      setError('Không tìm thấy token, link đã hết hạn!')
      return
    }

    if (password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự')
      return
    }

    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp')
      return
    }

    setLoading(true)

    try {
      const res = await resetPasswordApi(token, password)
      
      if (res?.EC === 0) {
        setSuccess('Cập nhật mật khẩu thành công! Chuyển hướng đến đăng nhập...')
        setTimeout(() => {
          navigate('/login')
        }, 2000)
      } else {
        setError(res?.EM || 'Cập nhật thất bại')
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
        <h1>Đặt Lại Mật Khẩu</h1>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        {!token && (
          <div className="error-message">
            Link không hợp lệ! <Link to="/login">Quay lại đăng nhập</Link>
          </div>
        )}
        
        {token && (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Mật khẩu mới:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
              />
            </div>

            <div className="form-group">
              <label>Xác nhận mật khẩu:</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="Nhập lại mật khẩu"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? 'Đang xử lý...' : 'Xác Nhận'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default ResetPassword