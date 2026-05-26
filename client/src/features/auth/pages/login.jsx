import { Link } from "react-router-dom";
import { useLogin } from "../hooks/useLogin";
import "../../../styles/auth.css";

function Login() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    error,
    loading,
    handleSubmit
  } = useLogin();

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Đăng nhập</h1>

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
            {loading ? "Đang xử lý..." : "Đăng nhập"}
          </button>
        </form>

        <div className="auth-links">
          <Link to="/forgot-password" className="link">Quên mật khẩu?</Link>
          <span>|</span>
          <Link to="/register" className="link">Đăng ký tài khoản</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
