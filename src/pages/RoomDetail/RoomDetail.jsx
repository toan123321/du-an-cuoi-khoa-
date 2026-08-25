import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import airbnbApi from "../../api/airbnbApi";

function RoomDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // =========================
  // STATE PHÒNG
  // =========================
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // STATE ĐẶT PHÒNG
  // =========================
  const [ngayDen, setNgayDen] = useState("");
  const [ngayDi, setNgayDi] = useState("");
  const [soLuongKhach, setSoLuongKhach] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);

  // =========================
  // LẤY CHI TIẾT PHÒNG
  // =========================
  useEffect(() => {
    if (!id) {
      setError("Không tìm thấy mã phòng.");
      setLoading(false);
      return;
    }

    airbnbApi
      .get(`/phong-thue/${id}`)
      .then((res) => {
        console.log("========== CHI TIẾT PHÒNG ==========");
        console.log("Response:", res.data);

        const data = res.data?.content || res.data;

        setRoom(data);
      })
      .catch((err) => {
        console.error("========== LỖI CHI TIẾT PHÒNG ==========");
        console.error(err);
        console.error("Response:", err.response?.data);

        setError(
          err.response?.data?.message ||
            "Không thể tải thông tin phòng."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  // =========================
  // ĐẶT PHÒNG
  // =========================
  const handleBooking = async () => {
    // =========================
    // LẤY USER ĐÃ ĐĂNG NHẬP
    // =========================
    const savedUser = localStorage.getItem("user");

    console.log("========== KIỂM TRA ĐĂNG NHẬP ==========");
    console.log("User trong localStorage:", savedUser);

    // CHỈ kiểm tra user
    // Không bắt accessToken ở đây nữa
    if (!savedUser) {
      alert("Bạn cần đăng nhập trước khi đặt phòng.");
      navigate("/login");
      return;
    }

    // =========================
    // ĐỌC USER
    // =========================
    let user;

    try {
      user = JSON.parse(savedUser);
    } catch (error) {
      console.error("Không đọc được user:", error);

      localStorage.removeItem("user");

      alert("Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.");

      navigate("/login");
      return;
    }

    console.log("========== USER ĐANG ĐĂNG NHẬP ==========");
    console.log(user);

    // =========================
    // KIỂM TRA NGÀY NHẬN
    // =========================
    if (!ngayDen) {
      alert("Vui lòng chọn ngày nhận phòng.");
      return;
    }

    // =========================
    // KIỂM TRA NGÀY TRẢ
    // =========================
    if (!ngayDi) {
      alert("Vui lòng chọn ngày trả phòng.");
      return;
    }

    // =========================
    // KIỂM TRA NGÀY
    // =========================
    if (new Date(ngayDi) <= new Date(ngayDen)) {
      alert("Ngày trả phòng phải sau ngày nhận phòng.");
      return;
    }

    // =========================
    // KIỂM TRA SỐ KHÁCH
    // =========================
    if (Number(soLuongKhach) < 1) {
      alert("Số lượng khách phải lớn hơn 0.");
      return;
    }

    // =========================
    // LẤY MÃ NGƯỜI DÙNG
    // =========================
    console.log("========== USER LƯU TRONG LOCALSTORAGE ==========");
    console.log(user);
    
    console.log("User thật:", user.user);
    console.log("ID người dùng:", user.user?.id);
    console.log("Token:", user.token);
    
    const maNguoiDung = user.user?.id;
    
    console.log("Mã người dùng:", maNguoiDung);

    if (!maNguoiDung) {
      console.error(
        "Không tìm thấy mã người dùng trong user:",
        user
      );

      alert(
        "Không tìm thấy mã người dùng. Vui lòng đăng nhập lại."
      );

      return;
    }

    // =========================
    // DỮ LIỆU GỬI API
    // =========================
    const bookingData = {
      id: 0,
      maPhong: Number(id),
      ngayDen: new Date(
        `${ngayDen}T00:00:00`
      ).toISOString(),
      ngayDi: new Date(
        `${ngayDi}T00:00:00`
      ).toISOString(),
      soLuongKhach: Number(soLuongKhach),
      maNguoiDung: Number(maNguoiDung),
    };

    console.log("========== DỮ LIỆU ĐẶT PHÒNG ==========");
    console.log(bookingData);

    // =========================
    // GỌI API ĐẶT PHÒNG
    // =========================
    try {
      setBookingLoading(true);

      const res = await airbnbApi.post(
        "/dat-phong",
        bookingData
      );

      console.log(
        "========== ĐẶT PHÒNG THÀNH CÔNG =========="
      );

      console.log("Response:", res.data);

      alert("🎉 Đặt phòng thành công!");

    } catch (err) {
      console.error(
        "========== LỖI ĐẶT PHÒNG =========="
      );

      console.error(err);
      console.error(
        "Response:",
        err.response?.data
      );

      // Nếu API trả về lỗi xác thực
      if (
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {
        alert(
          "Phiên đăng nhập không còn hợp lệ. Vui lòng đăng nhập lại."
        );

        localStorage.removeItem("user");
        localStorage.removeItem("accessToken");

        navigate("/login");

        return;
      }

      alert(
        err.response?.data?.message ||
          "Đặt phòng thất bại. Vui lòng kiểm tra lại thông tin."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <main className="container py-5 text-center">
        <div
          className="spinner-border text-danger"
          role="status"
        ></div>

        <p className="mt-3">
          Đang tải thông tin phòng...
        </p>
      </main>
    );
  }

  // =========================
  // ERROR
  // =========================
  if (error) {
    return (
      <main className="container py-5">
        <div className="alert alert-danger">
          <h5>
            Không tải được phòng
          </h5>

          <p className="mb-0">
            {error}
          </p>
        </div>
      </main>
    );
  }

  // =========================
  // KHÔNG CÓ PHÒNG
  // =========================
  if (!room) {
    return (
      <main className="container py-5 text-center">
        <h3>
          Không tìm thấy phòng
        </h3>

        <button
          className="btn btn-danger mt-3"
          onClick={() => navigate("/")}
        >
          Quay lại trang chủ
        </button>
      </main>
    );
  }

  // =========================
  // GIAO DIỆN
  // =========================
  return (
    <main className="container py-5">

      {/* QUAY LẠI */}
      <button
        type="button"
        className="btn btn-light mb-4"
        onClick={() => navigate(-1)}
      >
        ← Quay lại
      </button>

      {/* TIÊU ĐỀ */}
      <div className="mb-4">
        <h1 className="fw-bold">
          {room.tenPhong || "Chi tiết phòng"}
        </h1>

        <p className="text-muted mb-0">
          📍 Vị trí{" "}
          {room.maViTri || "Việt Nam"}
        </p>
      </div>

      {/* ẢNH + THÔNG TIN */}
      <div className="row g-4">

        {/* =========================
            HÌNH ẢNH
        ========================= */}
        <div className="col-12 col-lg-7">

          <div
            style={{
              width: "100%",
              height: "520px",
              borderRadius: "20px",
              overflow: "hidden",
              background: "#f1f1f1",
            }}
          >

            <img
              src={
                room.hinhAnh ||
                "https://via.placeholder.com/800x600?text=Airbnb"
              }
              alt={
                room.tenPhong ||
                "Phòng Airbnb"
              }
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />

          </div>

        </div>

        {/* =========================
            THÔNG TIN + ĐẶT PHÒNG
        ========================= */}
        <div className="col-12 col-lg-5">

          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "20px",
              padding: "25px",
              background: "#fff",
              boxShadow:
                "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >

            {/* GIÁ */}
            <div className="d-flex justify-content-between align-items-center mb-3">

              <h3 className="fw-bold mb-0">

                ${room.giaTien ?? 0}

                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: "400",
                  }}
                >
                  {" "}
                  / đêm
                </span>

              </h3>

              <span>
                ⭐ {room.danhGia ?? 0}
              </span>

            </div>

            <hr />

            {/* MÔ TẢ */}
            <p
              style={{
                color: "#555",
                lineHeight: "1.7",
              }}
            >
              {room.moTa ||
                "Phòng nghỉ tiện nghi, phù hợp cho chuyến đi của bạn."}
            </p>

            <hr />

            {/* ĐẶT PHÒNG */}
            <h3 className="fw-bold mb-4">
              Đặt phòng
            </h3>

            {/* NGÀY ĐẾN */}
            <div className="mb-3">

              <label
                className="form-label fw-semibold"
                htmlFor="ngayDen"
              >
                Ngày nhận phòng
              </label>

              <input
                id="ngayDen"
                type="date"
                className="form-control"
                value={ngayDen}
                onChange={(e) =>
                  setNgayDen(e.target.value)
                }
              />

            </div>

            {/* NGÀY ĐI */}
            <div className="mb-3">

              <label
                className="form-label fw-semibold"
                htmlFor="ngayDi"
              >
                Ngày trả phòng
              </label>

              <input
                id="ngayDi"
                type="date"
                className="form-control"
                value={ngayDi}
                onChange={(e) =>
                  setNgayDi(e.target.value)
                }
              />

            </div>

            {/* SỐ KHÁCH */}
            <div className="mb-4">

              <label
                className="form-label fw-semibold"
                htmlFor="soLuongKhach"
              >
                Số lượng khách
              </label>

              <input
                id="soLuongKhach"
                type="number"
                min="1"
                className="form-control"
                value={soLuongKhach}
                onChange={(e) =>
                  setSoLuongKhach(
                    e.target.value
                  )
                }
              />

            </div>

            {/* NÚT ĐẶT PHÒNG */}
            <button
              type="button"
              className="btn btn-danger w-100 rounded-pill py-3 fw-bold"
              onClick={handleBooking}
              disabled={bookingLoading}
            >

              {bookingLoading
                ? "Đang đặt phòng..."
                : "Đặt phòng"}

            </button>

          </div>

        </div>

      </div>

    </main>
  );
}

export default RoomDetail;

