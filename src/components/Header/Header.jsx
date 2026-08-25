import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
const navigate = useNavigate();

const [user, setUser] = useState(null);

useEffect(() => {
const loadUser = () => {
const savedUser = localStorage.getItem("user");


  if (!savedUser) {
    setUser(null);
    return;
  }

  try {
    const parsedUser = JSON.parse(savedUser);

    console.log(
      "========== USER ĐANG ĐĂNG NHẬP =========="
    );
    console.log(parsedUser);

    setUser(parsedUser);
  } catch (error) {
    console.error(
      "Không đọc được user:",
      error
    );

    localStorage.removeItem("user");
    setUser(null);
  }
};

loadUser();


}, []);

const handleLogout = () => {
localStorage.removeItem("user");
localStorage.removeItem("accessToken");


setUser(null);

navigate("/");


};

/*

* API có thể trả thông tin user
* ở nhiều dạng khác nhau.
  */

const userName =
user?.name ||
user?.hoTen ||
user?.taiKhoan ||
user?.email ||
user?.user?.name ||
user?.user?.hoTen ||
user?.user?.taiKhoan ||
user?.user?.email ||
user?.content?.name ||
user?.content?.hoTen ||
user?.content?.taiKhoan ||
user?.content?.email ||
"Bạn";

return (
<header
style={{
height: "80px",
borderBottom: "1px solid #eee",
background: "#fff",
position: "sticky",
top: 0,
zIndex: 1000,
}}
>
<div
className="container h-100"
style={{
display: "flex",
alignItems: "center",
justifyContent: "space-between",
}}
>
{/* LOGO */}
<div
onClick={() => navigate("/")}
style={{
display: "flex",
alignItems: "center",
gap: "8px",
cursor: "pointer",
color: "#ff385c",
fontSize: "25px",
fontWeight: "700",
}}
>
🏠 airbnb </div>

```
    {/* MENU */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "15px",
      }}
    >
      {/* KHÁM PHÁ */}
      <button
        type="button"
        onClick={() => navigate("/")}
        className="btn btn-light rounded-pill px-4"
      >
        🏠 Khám phá
      </button>

      {/* YÊU THÍCH */}
      <button
        type="button"
        onClick={() => navigate("/favorites")}
        className="btn btn-link text-dark text-decoration-none fw-semibold"
      >
        ❤️ Yêu thích
      </button>

      {/* ĐẶT PHÒNG */}
      <button
        type="button"
        onClick={() => navigate("/booking")}
        className="btn btn-link text-dark text-decoration-none fw-semibold"
      >
        📋 Đặt phòng
      </button>

      {/* CHƯA ĐĂNG NHẬP */}
      {!user ? (
        <>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="btn btn-link text-dark text-decoration-none fw-semibold"
          >
            Đăng nhập
          </button>

          <button
            type="button"
            onClick={() => navigate("/register")}
            className="btn btn-danger rounded-pill px-4"
          >
            Đăng ký
          </button>
        </>
      ) : (
        <>
          {/* PROFILE */}
          <div
            onClick={() =>
              navigate("/profile")
            }
            style={{
              fontWeight: "600",
              whiteSpace: "nowrap",
              cursor: "pointer",
              padding: "8px 12px",
              borderRadius: "12px",
              transition:
                "background 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background =
                "#f5f5f5";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background =
                "transparent";
            }}
            title="Xem trang cá nhân"
          >
            👤 Xin chào, {userName}
          </div>

          {/* ĐĂNG XUẤT */}
          <button
            type="button"
            onClick={handleLogout}
            className="btn btn-outline-danger rounded-pill px-4"
          >
            Đăng xuất
          </button>
        </>
      )}

      {/* MENU */}
      <button
        type="button"
        className="btn btn-outline-secondary rounded-circle"
        style={{
          width: "44px",
          height: "44px",
        }}
      >
        ☰
      </button>
    </div>
  </div>
</header>


);
}

export default Header;
