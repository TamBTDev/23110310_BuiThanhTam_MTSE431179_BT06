import { Link } from "react-router-dom";
import { useRegister } from "../hooks/useRegister";
import "../../../styles/auth.css";

function Register() {
  const {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    success,
    loading,
    handleSubmit
  } = useRegister();

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Đăng ký</h1>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Tên:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Nhập tên của bạn"
            />
          </div>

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
              placeholder="Nhập mật khẩu (tối thiểu 6 ký tự)"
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
            {loading ? "Đang xử lý..." : "Đăng ký"}
          </button>
        </form>

        <div className="auth-links">
          <span>Đã có tài khoản?</span>
          <Link to="/login" className="link">Đăng nhập</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
