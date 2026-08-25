import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Favorites() {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("favorites");

      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Không đọc được danh sách yêu thích:", error);
    }
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter((room) => room.id !== id);

    setFavorites(updated);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updated)
    );
  };

  return (
    <main className="container py-5">

      <div className="mb-4">
        <h2 className="fw-bold">
          ❤️ Phòng yêu thích
        </h2>

        <p className="text-muted">
          Những phòng bạn đã lưu
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-5">

          <div
            style={{
              fontSize: "60px",
            }}
          >
            ♡
          </div>

          <h4 className="fw-bold mt-3">
            Chưa có phòng yêu thích
          </h4>

          <p className="text-muted">
            Hãy bấm biểu tượng ❤️ trên những phòng bạn thích.
          </p>

          <button
            type="button"
            className="btn btn-danger rounded-pill px-4"
            onClick={() => navigate("/")}
          >
            Khám phá phòng
          </button>

        </div>
      ) : (

        <div className="row g-4">

          {favorites.map((room) => (

            <div
              className="col-12 col-sm-6 col-lg-4 col-xl-3"
              key={room.id}
            >

              <div
                className="room-card"
                style={{
                  cursor: "pointer",
                }}
                onClick={() => navigate(`/room/${room.id}`)}
              >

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

                  <button
                    type="button"
                    className="room-card__heart"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFavorite(room.id);
                    }}
                    style={{
                      color: "#ff385c",
                      fontSize: "24px",
                    }}
                  >
                    ♥
                  </button>

                </div>

                <div className="room-card__content">

                  <div className="room-card__title-row">

                    <h3>
                      {room.tenPhong ||
                        "Phòng chưa có tên"}
                    </h3>

                    <span>
                      ⭐ {room.danhGia ?? 0}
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
                      ${room.giaTien ?? 0}
                    </strong>

                    <span>
                      {" "} / đêm
                    </span>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </main>
  );
}

export default Favorites;