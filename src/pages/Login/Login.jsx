import { useState } from "react";
import { useNavigate } from "react-router-dom";
import airbnbApi from "../../api/airbnbApi";
function Login() {
const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const handleLogin = async (e) => {
e.preventDefault();


setError("");

if (!email || !password) {
  setError("Vui lòng nhập email và mật khẩu.");
  return;
}

try {
  setLoading(true);

  const response = await airbnbApi.post("/auth/signin", {
    email,
    password,
  });

  console.log("========== ĐĂNG NHẬP ==========");
  console.log("Response:", response.data);

  const user = response.data?.content;

  if (!user) {
    setError("Đăng nhập thất bại.");
    return;
  }

  // Lưu thông tin người dùng
  localStorage.setItem("user", JSON.stringify(user));

  // Lưu accessToken nếu API trả về
  if (user.accessToken) {
    localStorage.setItem(
      "accessToken",
      user.accessToken
    );
  }

  alert("Đăng nhập thành công!");

  // Reload trang để Header nhận user mới
  window.location.href = "/";
} catch (err) {
  console.error("========== LỖI ĐĂNG NHẬP ==========");
  console.error(err);
  console.error("Response:", err.response?.data);

  setError(
    err.response?.data?.message ||
    "Email hoặc mật khẩu không chính xác."
  );
} finally {
  setLoading(false);
}


};

return ( <main className="container py-5">
<div
className="mx-auto"
style={{
maxWidth: "450px",
}}
> <div className="text-center mb-4"> <h1 className="fw-bold">
Đăng nhập </h1>


      <p className="text-muted">
        Đăng nhập để tiếp tục sử dụng Airbnb
      </p>
    </div>

    <div className="card border-0 shadow-sm rounded-4">
      <div className="card-body p-4 p-md-5">

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>

          {/* EMAIL */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Email
            </label>

            <input
              type="email"
              className="form-control form-control-lg rounded-3"
              placeholder="Nhập email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              disabled={loading}
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <label className="form-label fw-semibold">
              Mật khẩu
            </label>

            <input
              type="password"
              className="form-control form-control-lg rounded-3"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              disabled={loading}
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="btn btn-danger btn-lg w-100 rounded-3"
            disabled={loading}
          >
            {loading
              ? "Đang đăng nhập..."
              : "Đăng nhập"}
          </button>

        </form>

        <div className="text-center mt-4">
          <span className="text-muted">
            Chưa có tài khoản?
          </span>

          <button
            type="button"
            className="btn btn-link text-danger fw-semibold text-decoration-none"
            onClick={() => navigate("/register")}
          >
            Đăng ký
          </button>
        </div>

      </div>
    </div>
  </div>
</main>


);
}

export default Login;
