import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import airbnbApi from "../../api/airbnbApi";

function Profile() {
const navigate = useNavigate();

const [user, setUser] = useState(null);

const [form, setForm] = useState({
name: "",
email: "",
phone: "",
birthday: "",
gender: true,
avatar: "",
});

const [editing, setEditing] = useState(false);
const [saving, setSaving] = useState(false);

useEffect(() => {
const savedUser = localStorage.getItem("user");


if (!savedUser) {
  navigate("/login");
  return;
}

try {
  const parsed = JSON.parse(savedUser);

  console.log(
    "========== PROFILE USER =========="
  );
  console.log(parsed);

  const currentUser =
    parsed.user || parsed;

  setUser(currentUser);

  setForm({
    name:
      currentUser.name ||
      currentUser.hoTen ||
      "",
    email:
      currentUser.email || "",
    phone:
      currentUser.phone ||
      currentUser.soDt ||
      "",
    birthday:
      currentUser.birthday || "",
    gender:
      currentUser.gender ?? true,
    avatar:
      currentUser.avatar || "",
  });
} catch (error) {
  console.error(
    "Không đọc được tài khoản:",
    error
  );

  localStorage.removeItem("user");
  localStorage.removeItem("accessToken");

  navigate("/login");
}


}, [navigate]);

// =========================
// THAY ĐỔI INPUT
// =========================

const handleChange = (e) => {
const { name, value } = e.target;

setForm((prev) => ({
  ...prev,
  [name]: value,
}));


};

// =========================
// CẬP NHẬT THÔNG TIN
// =========================

const handleUpdate = async (e) => {
e.preventDefault();


if (!user) {
  alert(
    "Không tìm thấy tài khoản. Vui lòng đăng nhập lại."
  );
  return;
}

if (!form.name.trim()) {
  alert("Vui lòng nhập họ tên.");
  return;
}

if (!form.email.trim()) {
  alert("Vui lòng nhập email.");
  return;
}

if (!form.phone.trim()) {
  alert("Vui lòng nhập số điện thoại.");
  return;
}

try {
  setSaving(true);

  const userId =
    user.id ||
    user.maNguoiDung;

  /*
   * Dữ liệu gửi lên API.
   *
   * API CyberSoft thường sử dụng
   * các trường tiếng Việt cho model
   * người dùng.
   */

  const updateData = {
    id: Number(userId),

    name: form.name,

    email: form.email,

    phone: form.phone,

    birthday: form.birthday,

    gender:
      form.gender === true ||
      form.gender === "true",

    avatar: form.avatar,
  };

  console.log(
    "========== DỮ LIỆU CẬP NHẬT =========="
  );

  console.log(updateData);

  const res = await airbnbApi.put(
    `/users/${userId}`,
    updateData
  );

  console.log(
    "========== CẬP NHẬT THÀNH CÔNG =========="
  );

  console.log(res.data);

  /*
   * API có thể trả user ở nhiều dạng.
   */

  const updatedUser =
    res.data?.content ||
    res.data?.user ||
    res.data ||
    {
      ...user,
      ...updateData,
    };

  /*
   * Giữ token cũ.
   */

  const savedUser =
    JSON.parse(
      localStorage.getItem("user")
    );

  const newLocalUser = {
    ...savedUser,
    user: {
      ...(savedUser.user || user),
      ...updatedUser,
    },
  };

  localStorage.setItem(
    "user",
    JSON.stringify(newLocalUser)
  );

  /*
   * Cập nhật giao diện ngay.
   */

  setUser({
    ...(user || {}),
    ...updatedUser,
  });

  setForm({
    name:
      updatedUser.name ||
      updatedUser.hoTen ||
      form.name,

    email:
      updatedUser.email ||
      form.email,

    phone:
      updatedUser.phone ||
      updatedUser.soDt ||
      form.phone,

    birthday:
      updatedUser.birthday ||
      form.birthday,

    gender:
      updatedUser.gender ??
      form.gender,

    avatar:
      updatedUser.avatar ||
      form.avatar,
  });

  setEditing(false);

  alert(
    "🎉 Cập nhật thông tin thành công!"
  );
} catch (error) {
  console.error(
    "========== LỖI CẬP NHẬT =========="
  );

  console.error(error);

  console.error(
    "Response:",
    error.response?.data
  );

  alert(
    error.response?.data?.message ||
      "Cập nhật thông tin thất bại."
  );
} finally {
  setSaving(false);
}

};

// =========================
// HỦY CHỈNH SỬA
// =========================

const handleCancel = () => {
setForm({
name:
user?.name ||
user?.hoTen ||
"",

  email:
    user?.email || "",

  phone:
    user?.phone ||
    user?.soDt ||
    "",

  birthday:
    user?.birthday || "",

  gender:
    user?.gender ?? true,

  avatar:
    user?.avatar || "",
});

setEditing(false);

};

// =========================
// LOADING
// =========================

if (!user) {
return ( <main className="container py-5 text-center"> <div
       className="spinner-border text-danger"
       role="status"
     ></div>

    <p className="mt-3">
      Đang tải thông tin tài khoản...
    </p>
  </main>
);

}

const userName =
user.name ||
user.hoTen ||
user.taiKhoan ||
"Chưa cập nhật";

const avatar =
form.avatar ||
"https://ui-avatars.com/api/?name=" +
encodeURIComponent(userName) +
"&background=ff385c&color=fff&size=200";

return (
<main
className="container py-5"
style={{
maxWidth: "1000px",
}}
>
{/* =========================
TIÊU ĐỀ
========================= */}

  <div className="mb-4">
    <h1 className="fw-bold">
      Tài khoản
    </h1>

    <p className="text-muted">
      Quản lý thông tin cá nhân của bạn
    </p>
  </div>

  {/* =========================
      PROFILE CARD
  ========================= */}

  <div
    style={{
      background: "#fff",
      border: "1px solid #eee",
      borderRadius: "24px",
      padding: "35px",
      boxShadow:
        "0 5px 25px rgba(0,0,0,0.08)",
    }}
  >
    {/* =========================
        AVATAR + TÊN
    ========================= */}

    <div
      className="d-flex align-items-center"
      style={{
        gap: "25px",
        marginBottom: "30px",
      }}
    >
      <img
        src={avatar}
        alt="Avatar"
        style={{
          width: "110px",
          height: "110px",
          borderRadius: "50%",
          objectFit: "cover",
          border:
            "4px solid #fff",
          boxShadow:
            "0 3px 15px rgba(0,0,0,0.15)",
        }}
      />

      <div>
        <h2 className="fw-bold mb-1">
          {userName}
        </h2>

        <p className="text-muted mb-0">
          {form.email}
        </p>
      </div>
    </div>

    <hr />

    {!editing ? (
      <>
        {/* =========================
            XEM THÔNG TIN
        ========================= */}

        <h4 className="fw-bold mt-4 mb-4">
          Thông tin cá nhân
        </h4>

        <div className="row g-4">

          <div className="col-12 col-md-6">
            <div className="profile-info">
              <small className="text-muted">
                Họ và tên
              </small>

              <div className="fw-semibold mt-1">
                👤 {userName}
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="profile-info">
              <small className="text-muted">
                Email
              </small>

              <div className="fw-semibold mt-1">
                📧 {form.email}
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="profile-info">
              <small className="text-muted">
                Số điện thoại
              </small>

              <div className="fw-semibold mt-1">
                📱 {form.phone || "Chưa cập nhật"}
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="profile-info">
              <small className="text-muted">
                Ngày sinh
              </small>

              <div className="fw-semibold mt-1">
                🎂 {form.birthday || "Chưa cập nhật"}
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="profile-info">
              <small className="text-muted">
                Giới tính
              </small>

              <div className="fw-semibold mt-1">
                ⚧️{" "}
                {form.gender === true
                  ? "Nam"
                  : "Nữ"}
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div className="profile-info">
              <small className="text-muted">
                Mã người dùng
              </small>

              <div className="fw-semibold mt-1">
                🆔{" "}
                {user.id ||
                  user.maNguoiDung ||
                  "Chưa có"}
              </div>
            </div>
          </div>

        </div>

        {/* =========================
            NÚT
        ========================= */}

        <div className="d-flex gap-3 mt-5">
          <button
            type="button"
            className="btn btn-danger rounded-pill px-4 py-2"
            onClick={() =>
              setEditing(true)
            }
          >
            ✏️ Chỉnh sửa thông tin
          </button>

          <button
            type="button"
            className="btn btn-light border rounded-pill px-4 py-2"
            onClick={() =>
              navigate("/")
            }
          >
            ← Về trang chủ
          </button>
        </div>
      </>
    ) : (
      <>
        {/* =========================
            FORM CHỈNH SỬA
        ========================= */}

        <h4 className="fw-bold mt-4 mb-4">
          Chỉnh sửa thông tin
        </h4>

        <form
          onSubmit={handleUpdate}
        >
          {/* HỌ TÊN */}

          <div className="mb-3">
            <label
              className="form-label fw-semibold"
            >
              Họ và tên
            </label>

            <input
              type="text"
              name="name"
              className="form-control"
              value={form.name}
              onChange={handleChange}
              placeholder="Nhập họ tên"
            />
          </div>

          {/* EMAIL */}

          <div className="mb-3">
            <label
              className="form-label fw-semibold"
            >
              Email
            </label>

            <input
              type="email"
              name="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              placeholder="Nhập email"
            />
          </div>

          {/* SỐ ĐIỆN THOẠI */}

          <div className="mb-3">
            <label
              className="form-label fw-semibold"
            >
              Số điện thoại
            </label>

            <input
              type="tel"
              name="phone"
              className="form-control"
              value={form.phone}
              onChange={handleChange}
              placeholder="Nhập số điện thoại"
            />
          </div>

          {/* NGÀY SINH */}

          <div className="mb-3">
            <label
              className="form-label fw-semibold"
            >
              Ngày sinh
            </label>

            <input
              type="date"
              name="birthday"
              className="form-control"
              value={form.birthday}
              onChange={handleChange}
            />
          </div>

          {/* GIỚI TÍNH */}

          <div className="mb-3">
            <label
              className="form-label fw-semibold"
            >
              Giới tính
            </label>

            <select
              name="gender"
              className="form-select"
              value={
                form.gender
                  ? "true"
                  : "false"
              }
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  gender:
                    e.target.value ===
                    "true",
                }))
              }
            >
              <option value="true">
                Nam
              </option>

              <option value="false">
                Nữ
              </option>
            </select>
          </div>

          {/* AVATAR */}

          <div className="mb-4">
            <label
              className="form-label fw-semibold"
            >
              Link ảnh đại diện
            </label>

            <input
              type="text"
              name="avatar"
              className="form-control"
              value={form.avatar}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>

          {/* NÚT */}

          <div className="d-flex gap-3">
            <button
              type="submit"
              className="btn btn-danger rounded-pill px-4"
              disabled={saving}
            >
              {saving
                ? "Đang lưu..."
                : "💾 Lưu thay đổi"}
            </button>

            <button
              type="button"
              className="btn btn-light border rounded-pill px-4"
              onClick={handleCancel}
              disabled={saving}
            >
              Hủy
            </button>
          </div>
        </form>
      </>
    )}
  </div>
</main>


);
}

export default Profile;
