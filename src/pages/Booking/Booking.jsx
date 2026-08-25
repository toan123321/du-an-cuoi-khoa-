import { useEffect, useState } from "react";
import airbnbApi from "../../api/airbnbApi";

function Booking() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // =========================
  // LẤY DANH SÁCH ĐẶT PHÒNG
  // =========================

  const getBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const savedUser = localStorage.getItem("user");

      if (!savedUser) {
        setError("Bạn chưa đăng nhập.");
        return;
      }

      const loginData = JSON.parse(savedUser);

      const maNguoiDung = loginData.user?.id;

      console.log(
        "========== LẤY LỊCH SỬ ĐẶT PHÒNG =========="
      );

      console.log(
        "Mã người dùng:",
        maNguoiDung
      );

      if (!maNguoiDung) {
        setError(
          "Không tìm thấy mã người dùng."
        );
        return;
      }

      const res = await airbnbApi.get(
        `/dat-phong/lay-theo-nguoi-dung/${maNguoiDung}`
      );

      console.log(
        "========== API LỊCH SỬ =========="
      );

      console.log("Response:", res.data);

      const data =
        res.data?.content ||
        res.data ||
        [];

      setBookings(
        Array.isArray(data) ? data : []
      );
    } catch (err) {
      console.error(
        "========== LỖI LỊCH SỬ ĐẶT PHÒNG =========="
      );

      console.error(err);

      console.error(
        "Response:",
        err.response?.data
      );

      setError(
        err.response?.data?.message ||
          "Không thể tải lịch sử đặt phòng."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBookings();
  }, []);

  // =========================
  // HỦY ĐẶT PHÒNG
  // =========================

  const handleDeleteBooking = async (bookingId) => {
    const confirmDelete = window.confirm(
      "Bạn có chắc muốn hủy đặt phòng này không?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeletingId(bookingId);

      console.log(
        "========== HỦY ĐẶT PHÒNG =========="
      );

      console.log(
        "Mã đặt phòng:",
        bookingId
      );

      await airbnbApi.delete(
        `/dat-phong/${bookingId}`
      );

      alert(
        "✅ Hủy đặt phòng thành công!"
      );

      // Tải lại danh sách
      await getBookings();
    } catch (err) {
      console.error(
        "========== LỖI HỦY ĐẶT PHÒNG =========="
      );

      console.error(err);

      console.error(
        "Response:",
        err.response?.data
      );

      alert(
        err.response?.data?.message ||
          "Không thể hủy đặt phòng."
      );
    } finally {
      setDeletingId(null);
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
          Đang tải lịch sử đặt phòng...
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
          <h5 className="fw-bold">
            Không thể tải lịch sử
          </h5>

          <p className="mb-0">
            {error}
          </p>
        </div>
      </main>
    );
  }

  // =========================
  // GIAO DIỆN
  // =========================

  return (
    <main className="container py-5">

      <div className="mb-4">
        <h1 className="fw-bold">
          📋 Đặt phòng của tôi
        </h1>

        <p className="text-muted">
          Quản lý những phòng bạn đã đặt.
        </p>
      </div>

      {/* KHÔNG CÓ BOOKING */}

      {bookings.length === 0 ? (
        <div className="text-center py-5">

          <div
            style={{
              fontSize: "70px",
            }}
          >
            🏠
          </div>

          <h4 className="fw-bold mt-3">
            Bạn chưa có đặt phòng nào
          </h4>

          <p className="text-muted">
            Hãy khám phá các phòng và đặt
            phòng ngay.
          </p>

        </div>
      ) : (

        /* DANH SÁCH BOOKING */

        <div className="row g-4">

          {bookings.map((booking) => (

            <div
              className="col-12 col-md-6 col-lg-4"
              key={booking.id}
            >

              <div
                className="card h-100"
                style={{
                  borderRadius: "20px",
                  border: "1px solid #eee",
                  overflow: "hidden",
                  boxShadow:
                    "0 5px 20px rgba(0,0,0,0.08)",
                }}
              >

                <div className="card-body p-4">

                  {/* HEADER */}

                  <div
                    className="d-flex justify-content-between align-items-center mb-3"
                  >

                    <h5 className="fw-bold mb-0">
                      🏠 Phòng #{booking.maPhong}
                    </h5>

                    <span className="badge bg-success">
                      Đã đặt
                    </span>

                  </div>

                  <hr />

                  {/* NGÀY ĐẾN */}

                  <div className="mb-3">

                    <div className="fw-semibold">
                      📅 Ngày nhận phòng
                    </div>

                    <div className="text-muted">
                      {booking.ngayDen
                        ? new Date(
                            booking.ngayDen
                          ).toLocaleDateString(
                            "vi-VN"
                          )
                        : "Chưa có"}
                    </div>

                  </div>

                  {/* NGÀY ĐI */}

                  <div className="mb-3">

                    <div className="fw-semibold">
                      📅 Ngày trả phòng
                    </div>

                    <div className="text-muted">
                      {booking.ngayDi
                        ? new Date(
                            booking.ngayDi
                          ).toLocaleDateString(
                            "vi-VN"
                          )
                        : "Chưa có"}
                    </div>

                  </div>

                  {/* SỐ KHÁCH */}

                  <div className="mb-3">

                    <div className="fw-semibold">
                      👥 Số lượng khách
                    </div>

                    <div className="text-muted">
                      {booking.soLuongKhach || 1} khách
                    </div>

                  </div>

                  {/* MÃ BOOKING */}

                  <div className="mb-4">

                    <div className="fw-semibold">
                      🧾 Mã đặt phòng
                    </div>

                    <div className="text-muted">
                      #{booking.id}
                    </div>

                  </div>

                  {/* HỦY */}

                  <button
                    type="button"
                    className="btn btn-outline-danger w-100 rounded-pill"
                    onClick={() =>
                      handleDeleteBooking(
                        booking.id
                      )
                    }
                    disabled={
                      deletingId === booking.id
                    }
                  >

                    {deletingId === booking.id
                      ? "Đang hủy..."
                      : "Hủy đặt phòng"}

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </main>
  );
}

export default Booking;