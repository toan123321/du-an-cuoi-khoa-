
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const navigate = useNavigate();

  // =========================
  // STATE TÌM KIẾM
  // =========================

  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  // =========================
  // STATE BỘ LỌC
  // =========================

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState("");

  // =========================
  // TÌM KIẾM
  // =========================

  const handleSearch = (e) => {
    e.preventDefault();

    // =========================
    // KIỂM TRA NGÀY
    // =========================

    if (checkIn && checkOut) {
      if (new Date(checkOut) <= new Date(checkIn)) {
        alert(
          "Ngày trả phòng phải sau ngày nhận phòng."
        );
        return;
      }
    }

    // =========================
    // KIỂM TRA GIÁ
    // =========================

    if (
      minPrice &&
      maxPrice &&
      Number(minPrice) > Number(maxPrice)
    ) {
      alert(
        "Giá thấp nhất không được lớn hơn giá cao nhất."
      );
      return;
    }

    // =========================
    // TẠO QUERY
    // =========================

    const params = new URLSearchParams();

    if (location.trim()) {
      params.set(
        "location",
        location.trim()
      );
    }

    if (checkIn) {
      params.set(
        "checkIn",
        checkIn
      );
    }

    if (checkOut) {
      params.set(
        "checkOut",
        checkOut
      );
    }

    params.set(
      "guests",
      guests
    );

    if (minPrice) {
      params.set(
        "minPrice",
        minPrice
      );
    }

    if (maxPrice) {
      params.set(
        "maxPrice",
        maxPrice
      );
    }

    if (rating) {
      params.set(
        "rating",
        rating
      );
    }

    // =========================
    // LOG
    // =========================

    console.log(
      "========== TÌM KIẾM =========="
    );

    console.log({
      location,
      checkIn,
      checkOut,
      guests,
      minPrice,
      maxPrice,
      rating,
    });

    // =========================
    // CHUYỂN VỀ HOME
    // =========================

    navigate(
      `/?${params.toString()}`
    );
  };

  // =========================
  // XÓA BỘ LỌC
  // =========================

  const handleClear = () => {
    setLocation("");
    setCheckIn("");
    setCheckOut("");
    setGuests(1);

    setMinPrice("");
    setMaxPrice("");
    setRating("");

    navigate("/");
  };

  // =========================
  // RENDER
  // =========================

  return (
    <div className="container py-3">

      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          alignItems: "center",
          background: "#fff",
          border: "1px solid #ddd",
          borderRadius: "50px",
          padding: "8px 10px 8px 20px",
          boxShadow:
            "0 3px 15px rgba(0,0,0,0.08)",
          gap: "5px",
        }}
      >

        {/* =========================
            ĐỊA ĐIỂM
        ========================= */}

        <div className="search-item">

          <span className="search-icon">
            📍
          </span>

          <div>
            <label>
              Địa điểm
            </label>

            <input
              type="text"
              placeholder="Bạn muốn đi đâu?"
              value={location}
              onChange={(e) =>
                setLocation(
                  e.target.value
                )
              }
            />
          </div>

        </div>

        <div className="search-divider"></div>

        {/* =========================
            NHẬN PHÒNG
        ========================= */}

        <div className="search-item">

          <span className="search-icon">
            📅
          </span>

          <div>
            <label>
              Nhận phòng
            </label>

            <input
              type="date"
              value={checkIn}
              onChange={(e) =>
                setCheckIn(
                  e.target.value
                )
              }
            />
          </div>

        </div>

        <div className="search-divider"></div>

        {/* =========================
            TRẢ PHÒNG
        ========================= */}

        <div className="search-item">

          <span className="search-icon">
            📅
          </span>

          <div>
            <label>
              Trả phòng
            </label>

            <input
              type="date"
              value={checkOut}
              onChange={(e) =>
                setCheckOut(
                  e.target.value
                )
              }
            />
          </div>

        </div>

        <div className="search-divider"></div>

        {/* =========================
            SỐ KHÁCH
        ========================= */}

        <div className="search-item guests">

          <span className="search-icon">
            👤
          </span>

          <div>
            <label>
              Khách
            </label>

            <select
              value={guests}
              onChange={(e) =>
                setGuests(
                  Number(
                    e.target.value
                  )
                )
              }
            >
              <option value="1">
                1 khách
              </option>

              <option value="2">
                2 khách
              </option>

              <option value="3">
                3 khách
              </option>

              <option value="4">
                4 khách
              </option>

              <option value="5">
                5 khách
              </option>

              <option value="6">
                6 khách
              </option>

              <option value="7">
                7 khách
              </option>

              <option value="8">
                8 khách
              </option>

            </select>
          </div>

        </div>

        {/* =========================
            NÚT BỘ LỌC
        ========================= */}

        <div
          style={{
            position: "relative",
          }}
        >

          <button
            type="button"
            className="btn btn-light rounded-pill"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            style={{
              height: "48px",
              whiteSpace: "nowrap",
            }}
          >
            ⚙️ Bộ lọc
          </button>

          <div
            className="dropdown-menu dropdown-menu-end p-3"
            style={{
              width: "280px",
              borderRadius: "16px",
            }}
          >

            {/* GIÁ TỪ */}

            <div className="mb-3">

              <label className="form-label fw-semibold">
                💰 Giá từ
              </label>

              <input
                type="number"
                min="0"
                className="form-control"
                placeholder="Ví dụ: 20"
                value={minPrice}
                onChange={(e) =>
                  setMinPrice(
                    e.target.value
                  )
                }
              />

            </div>

            {/* GIÁ ĐẾN */}

            <div className="mb-3">

              <label className="form-label fw-semibold">
                💰 Giá đến
              </label>

              <input
                type="number"
                min="0"
                className="form-control"
                placeholder="Ví dụ: 100"
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(
                    e.target.value
                  )
                }
              />

            </div>

            {/* ĐÁNH GIÁ */}

            <div className="mb-2">

              <label className="form-label fw-semibold">
                ⭐ Đánh giá tối thiểu
              </label>

              <select
                className="form-select"
                value={rating}
                onChange={(e) =>
                  setRating(
                    e.target.value
                  )
                }
              >

                <option value="">
                  Tất cả đánh giá
                </option>

                <option value="5">
                  ⭐ 5.0
                </option>

                <option value="4">
                  ⭐ 4.0 trở lên
                </option>

                <option value="3">
                  ⭐ 3.0 trở lên
                </option>

                <option value="2">
                  ⭐ 2.0 trở lên
                </option>

                <option value="1">
                  ⭐ 1.0 trở lên
                </option>

              </select>

            </div>

          </div>

        </div>

        {/* =========================
            XÓA
        ========================= */}

        {(location ||
          checkIn ||
          checkOut ||
          Number(guests) > 1 ||
          minPrice ||
          maxPrice ||
          rating) && (

          <button
            type="button"
            onClick={handleClear}
            style={{
              border: "none",
              background:
                "transparent",
              fontSize: "20px",
              cursor: "pointer",
              padding: "8px",
            }}
            title="Xóa bộ lọc"
          >
            ✕
          </button>

        )}

        {/* =========================
            TÌM KIẾM
        ========================= */}

        <button
          className="search-button"
          type="submit"
          style={{
            border: "none",
            background: "#ff385c",
            color: "#fff",
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            cursor: "pointer",
            fontSize: "20px",
            flexShrink: 0,
          }}
          title="Tìm kiếm"
        >
          🔍
        </button>

      </form>

    </div>
  );
}

export default SearchBar;

