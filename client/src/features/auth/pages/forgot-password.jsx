import { Link } from "react-router-dom";
import { useForgotPassword } from "../hooks/useForgotPassword";
import "../../../styles/auth.css";

function ForgotPassword() {
  const { email, setEmail, error, success, loading, handleSubmit } = useForgotPassword();

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Quên mật khẩu</h1>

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
            {loading ? "Đang xử lý..." : "Gửi yêu cầu"}
          </button>
        </form>

        <div className="auth-links">
          <Link to="/login" className="link">Quay lại đăng nhập</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
