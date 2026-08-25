
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import airbnbApi from "../../api/airbnbApi";

function Home() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // DANH SÁCH YÊU THÍCH
  // =========================

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("favorites");

      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error(
        "Không đọc được danh sách yêu thích:",
        error
      );

      return [];
    }
  });

  // =========================
  // LẤY ĐIỀU KIỆN TÌM KIẾM
  // =========================

  const location = (
    searchParams.get("location") || ""
  ).trim();

  const guests = Number(
    searchParams.get("guests") || 1
  );

  const checkIn =
    searchParams.get("checkIn") || "";

  const checkOut =
    searchParams.get("checkOut") || "";

  // =========================
  // LỌC GIÁ
  // =========================

  const minPrice = Number(
    searchParams.get("minPrice") || 0
  );

  const maxPriceParam =
    searchParams.get("maxPrice");

  const maxPrice = maxPriceParam
    ? Number(maxPriceParam)
    : Infinity;

  // =========================
  // LỌC ĐÁNH GIÁ
  // =========================

  const rating = Number(
    searchParams.get("rating") || 0
  );

  // =========================
  // LẤY DANH SÁCH PHÒNG
  // =========================

  useEffect(() => {
    airbnbApi
      .get("/phong-thue")
      .then((res) => {
        console.log(
          "========== API PHÒNG =========="
        );

        console.log(
          "Dữ liệu API:",
          res.data
        );

        const data =
          res.data?.content || [];

        setRooms(data);
      })
      .catch((err) => {
        console.error(
          "========== LỖI API PHÒNG =========="
        );

        console.error(err);

        console.error(
          "Response:",
          err.response?.data
        );

        setError(
          err.response?.data?.message ||
            "Không thể tải danh sách phòng."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // =========================
  // LỌC PHÒNG
  // =========================

  useEffect(() => {
    let result = [...rooms];

    // =========================
    // LỌC THEO ĐỊA ĐIỂM
    // =========================

    if (location) {
      const keyword =
        location.toLowerCase();

      result = result.filter((room) => {
        const tenPhong =
          String(
            room.tenPhong || ""
          ).toLowerCase();

        const moTa =
          String(
            room.moTa || ""
          ).toLowerCase();

        const maViTri =
          String(
            room.maViTri || ""
          ).toLowerCase();

        const tenViTri =
          String(
            room.tenViTri || ""
          ).toLowerCase();

        return (
          tenPhong.includes(keyword) ||
          moTa.includes(keyword) ||
          maViTri.includes(keyword) ||
          tenViTri.includes(keyword)
        );
      });
    }

    // =========================
    // LỌC THEO SỐ KHÁCH
    // =========================

    if (guests > 1) {
      result = result.filter((room) => {
        const soKhach = Number(
          room.khach ||
            room.soKhach ||
            room.soLuongKhach ||
            room.maxGuests ||
            room.khachToiDa ||
            0
        );

        // API có thông tin sức chứa
        if (soKhach > 0) {
          return soKhach >= guests;
        }

        // Nếu API không có trường sức chứa
        // thì không loại phòng
        return true;
      });
    }

    // =========================
    // LỌC THEO GIÁ
    // =========================

    if (
      minPrice > 0 ||
      maxPrice !== Infinity
    ) {
      result = result.filter((room) => {
        const price = Number(
          room.giaTien ||
            room.giaPhong ||
            room.price ||
            0
        );

        return (
          price >= minPrice &&
          price <= maxPrice
        );
      });
    }

    // =========================
    // LỌC THEO ĐÁNH GIÁ
    // =========================

    if (rating > 0) {
      result = result.filter((room) => {
        const roomRating = Number(
          room.danhGia ||
            room.rating ||
            room.diemDanhGia ||
            0
        );

        return roomRating >= rating;
      });
    }

    // =========================
    // LOG ĐIỀU KIỆN
    // =========================

    console.log(
      "========== ĐIỀU KIỆN TÌM KIẾM =========="
    );

    console.log({
      location,
      guests,
      checkIn,
      checkOut,
      minPrice,
      maxPrice:
        maxPrice === Infinity
          ? "Không giới hạn"
          : maxPrice,
      rating,
    });

    console.log(
      "Số phòng ban đầu:",
      rooms.length
    );

    console.log(
      "Số phòng sau khi lọc:",
      result.length
    );

    setFilteredRooms(result);
  }, [
    rooms,
    location,
    guests,
    checkIn,
    checkOut,
    minPrice,
    maxPrice,
    rating,
  ]);

  // =========================
  // THÊM / XÓA YÊU THÍCH
  // =========================

  const toggleFavorite = (room) => {
    setFavorites((prev) => {
      const exists = prev.some(
        (item) => item.id === room.id
      );

      let updated;

      if (exists) {
        updated = prev.filter(
          (item) => item.id !== room.id
        );

        console.log(
          "Đã bỏ yêu thích:",
          room
        );
      } else {
        updated = [
          ...prev,
          room,
        ];

        console.log(
          "Đã thêm yêu thích:",
          room
        );
      }

      localStorage.setItem(
        "favorites",
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  // =========================
  // XÓA TÌM KIẾM
  // =========================

  const clearSearch = () => {
    navigate("/");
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
          Đang tải danh sách phòng...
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
            Không tải được danh sách phòng
          </h5>

          <p className="mb-0">
            {error}
          </p>

        </div>

      </main>
    );
  }

  // =========================
  // KIỂM TRA CÓ BỘ LỌC
  // =========================

  const hasFilter =
    location ||
    guests > 1 ||
    checkIn ||
    checkOut ||
    minPrice > 0 ||
    maxPrice !== Infinity ||
    rating > 0;

  // =========================
  // GIAO DIỆN
  // =========================

  return (
    <main className="container py-4">

      {/* =========================
          TIÊU ĐỀ
      ========================= */}

      <div className="mb-4">

        <h2 className="fw-bold">
          {location
            ? `Phòng tại "${location}"`
            : "Khám phá những nơi tuyệt vời"}
        </h2>

        <p className="text-muted mb-0">
          {hasFilter
            ? `Tìm thấy ${filteredRooms.length} phòng phù hợp`
            : "Tìm nơi ở phù hợp cho chuyến đi của bạn"}
        </p>

      </div>

      {/* =========================
          THÔNG TIN BỘ LỌC
      ========================= */}

      {hasFilter && (
        <div
          className="mb-4 p-3"
          style={{
            background: "#fff",
            border: "1px solid #eee",
            borderRadius: "15px",
          }}
        >

          <div
            className="d-flex align-items-center justify-content-between flex-wrap gap-2"
          >

            <div className="d-flex flex-wrap gap-2">

              {/* ĐỊA ĐIỂM */}

              {location && (
                <span className="badge bg-light text-dark p-2">
                  📍 {location}
                </span>
              )}

              {/* NGÀY NHẬN */}

              {checkIn && (
                <span className="badge bg-light text-dark p-2">
                  📅 Nhận: {checkIn}
                </span>
              )}

              {/* NGÀY TRẢ */}

              {checkOut && (
                <span className="badge bg-light text-dark p-2">
                  📅 Trả: {checkOut}
                </span>
              )}

              {/* KHÁCH */}

              {guests > 1 && (
                <span className="badge bg-light text-dark p-2">
                  👤 {guests} khách
                </span>
              )}

              {/* GIÁ TỪ */}

              {minPrice > 0 && (
                <span className="badge bg-light text-dark p-2">
                  💰 Từ ${minPrice}
                </span>
              )}

              {/* GIÁ ĐẾN */}

              {maxPrice !== Infinity && (
                <span className="badge bg-light text-dark p-2">
                  💰 Đến ${maxPrice}
                </span>
              )}

              {/* ĐÁNH GIÁ */}

              {rating > 0 && (
                <span className="badge bg-light text-dark p-2">
                  ⭐ {rating}.0+
                </span>
              )}

            </div>

            {/* XÓA */}

            <button
              type="button"
              className="btn btn-outline-danger btn-sm rounded-pill"
              onClick={clearSearch}
            >
              Xóa tìm kiếm
            </button>

          </div>

        </div>
      )}

      {/* =========================
          KHÔNG CÓ PHÒNG
      ========================= */}

      {filteredRooms.length === 0 ? (

        <div className="text-center py-5">

          <div
            style={{
              fontSize: "55px",
            }}
          >
            😢
          </div>

          <h4 className="fw-bold mt-3">
            Không tìm thấy phòng phù hợp
          </h4>

          <p className="text-muted">
            Hãy thử thay đổi địa điểm,
            giá hoặc mức đánh giá.
          </p>

          <button
            type="button"
            className="btn btn-danger rounded-pill px-4"
            onClick={clearSearch}
          >
            Xem tất cả phòng
          </button>

        </div>

      ) : (

        /* =========================
           DANH SÁCH PHÒNG
        ========================= */

        <div className="row g-4">

          {filteredRooms.map((room) => {

            // Kiểm tra yêu thích
            const isFavorite =
              favorites.some(
                (item) =>
                  item.id === room.id
              );

            return (
              <div
                className="col-12 col-sm-6 col-lg-4 col-xl-3"
                key={room.id}
              >

                {/* =========================
                    ROOM CARD
                ========================= */}

                <div
                  className="room-card"
                  onClick={() => {
                    console.log(
                      "Click phòng:",
                      room
                    );

                    navigate(
                      `/room/${room.id}`
                    );
                  }}
                  style={{
                    cursor: "pointer",
                  }}
                >

                  {/* =========================
                      ẢNH
                  ========================= */}

                  <div className="room-card__image-wrapper">

                    <img
                      className="room-card__image"
                      src={
                        room.hinhAnh ||
                        "https://via.placeholder.com/600x400?text=Airbnb"
                      }
                      alt={
                        room.tenPhong ||
                        "Phòng Airbnb"
                      }
                    />

                    {/* =========================
                        YÊU THÍCH
                    ========================= */}

                    <button
                      className="room-card__heart"
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();

                        toggleFavorite(
                          room
                        );
                      }}
                      style={{
                        color:
                          isFavorite
                            ? "#ff385c"
                            : "#222",

                        fontSize: "25px",

                        cursor: "pointer",
                      }}
                    >
                      {isFavorite
                        ? "♥"
                        : "♡"}
                    </button>

                  </div>

                  {/* =========================
                      THÔNG TIN
                  ========================= */}

                  <div className="room-card__content">

                    <div className="room-card__title-row">

                      <h3>
                        {room.tenPhong ||
                          "Phòng chưa có tên"}
                      </h3>

                      <span>
                        ★{" "}
                        {room.danhGia ??
                          room.rating ??
                          0}
                      </span>

                    </div>

                    <p className="room-card__location">

                      {room.maViTri
                        ? `Vị trí ${room.maViTri}`
                        : "Việt Nam"}

                    </p>

                    <p className="room-card__description">

                      {room.moTa ||
                        "Phòng nghỉ tiện nghi, phù hợp cho chuyến đi của bạn."}

                    </p>

                    <div className="room-card__price">

                      <strong>
                        $
                        {room.giaTien ??
                          room.giaPhong ??
                          room.price ??
                          0}
                      </strong>

                      <span>
                        {" "} / đêm
                      </span>

                    </div>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

      )}

    </main>
  );
}

export default Home;

