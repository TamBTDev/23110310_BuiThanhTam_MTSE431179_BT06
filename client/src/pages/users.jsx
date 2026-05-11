import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from '../util/axios.customize'
import '../styles/users.css'

function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    const userData = localStorage.getItem('user')
    
    if (!token || !userData) {
      navigate('/login')
      return
    }

    // Kiểm tra quyền admin
    const user = JSON.parse(userData)
    if (user.role !== 'ADMIN') {
      alert('❌ Bạn không có quyền truy cập trang này!\nChỉ admin mới có thể xem danh sách users.')
      navigate('/')
      return
    }

    fetchUsers()
  }, [navigate])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await axios.get('/v1/api/user')
      
      if (response?.EC === 0) {
        setUsers(response?.data || [])
      } else {
        setError(response?.EM || 'Lỗi tải danh sách users')
      }
    } catch (err) {
      console.log(err)
      setError('Lỗi kết nối server')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="loading">Đang tải...</div>
  }

  return (
    <div className="users-container">
      <div className="users-header">
        <h1>Danh Sách Users</h1>
        <button onClick={() => navigate('/')} className="back-btn">
          ← Quay Lại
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
                <th>Vai Trò</th>
                <th>Ngày Tạo</th>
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
                      {user.role || 'User'}
                    </span>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString('vi-VN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Users
