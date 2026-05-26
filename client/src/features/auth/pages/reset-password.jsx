import { useSearchParams, Link } from "react-router-dom";
import { useResetPassword } from "../hooks/useResetPassword";
import "../../../styles/auth.css";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const {
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    error,
    success,
    loading,
    handleSubmit
  } = useResetPassword(token);

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Đặt lại mật khẩu</h1>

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
              {loading ? "Đang xử lý..." : "Xác nhận"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;
