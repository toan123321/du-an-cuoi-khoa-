import { useState } from "react";
import { useNavigate } from "react-router-dom";
import airbnbApi from "../../api/airbnbApi";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    birthday: "",
    gender: true,
    role: "USER",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Kiểm tra dữ liệu
    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.phone ||
      !formData.birthday
    ) {
      setError("Vui lòng nhập đầy đủ thông tin.");
      return;
    }

    try {
      setLoading(true);

      const dataToSend = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        birthday: formData.birthday,
        gender: formData.gender === true || formData.gender === "true",
        role: formData.role,
      };

      console.log("========== ĐĂNG KÝ ==========");
      console.log("Dữ liệu gửi lên API:", dataToSend);

      const response = await airbnbApi.post(
        "/auth/signup",
        dataToSend
      );

      console.log("========== KẾT QUẢ ĐĂNG KÝ ==========");
      console.log("Response:", response.data);

      setSuccess("Đăng ký tài khoản thành công!");

      // Xóa form
      setFormData({
        name: "",
        email: "",
        password: "",
        phone: "",
        birthday: "",
        gender: true,
        role: "USER",
      });

      // Sau 1.5 giây chuyển sang Login
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      console.error("========== LỖI ĐĂNG KÝ ==========");
      console.error(err);
      console.error("Response:", err.response?.data);

      setError(
        err.response?.data?.message ||
        "Đăng ký thất bại. Vui lòng kiểm tra lại thông tin."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container py-5">
      <div
        className="mx-auto"
        style={{
          maxWidth: "520px",
        }}
      >
        <div className="text-center mb-4">
          <h1 className="fw-bold">
            Đăng ký
          </h1>

          <p className="text-muted">
            Tạo tài khoản Airbnb của bạn
          </p>
        </div>

        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-4 p-md-5">

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            {success && (
              <div className="alert alert-success">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              {/* Họ tên */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Họ và tên
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control form-control-lg rounded-3"
                  placeholder="Nhập họ và tên"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  className="form-control form-control-lg rounded-3"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Mật khẩu */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Mật khẩu
                </label>

                <input
                  type="password"
                  name="password"
                  className="form-control form-control-lg rounded-3"
                  placeholder="Nhập mật khẩu"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Số điện thoại */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Số điện thoại
                </label>

                <input
                  type="tel"
                  name="phone"
                  className="form-control form-control-lg rounded-3"
                  placeholder="Nhập số điện thoại"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Ngày sinh */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Ngày sinh
                </label>

                <input
                  type="date"
                  name="birthday"
                  className="form-control form-control-lg rounded-3"
                  value={formData.birthday}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Giới tính */}
              <div className="mb-3">
                <label className="form-label fw-semibold d-block">
                  Giới tính
                </label>

                <div className="d-flex gap-4">

                  <div className="form-check">
                    <input
                      type="radio"
                      name="gender"
                      className="form-check-input"
                      value="true"
                      checked={formData.gender === true}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          gender: e.target.value === "true",
                        }))
                      }
                      disabled={loading}
                    />

                    <label className="form-check-label">
                      Nam
                    </label>
                  </div>

                  <div className="form-check">
                    <input
                      type="radio"
                      name="gender"
                      className="form-check-input"
                      value="false"
                      checked={formData.gender === false}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          gender: e.target.value === "true",
                        }))
                      }
                      disabled={loading}
                    />

                    <label className="form-check-label">
                      Nữ
                    </label>
                  </div>

                </div>
              </div>

              {/* Nút đăng ký */}
              <button
                type="submit"
                className="btn btn-danger btn-lg w-100 rounded-3 mt-3"
                disabled={loading}
              >
                {loading
                  ? "Đang đăng ký..."
                  : "Đăng ký"}
              </button>

            </form>

            <div className="text-center mt-4">
              <span className="text-muted">
                Đã có tài khoản?
              </span>

              <button
                type="button"
                className="btn btn-link text-danger fw-semibold text-decoration-none"
                onClick={() => navigate("/login")}
              >
                Đăng nhập
              </button>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

export default Register;