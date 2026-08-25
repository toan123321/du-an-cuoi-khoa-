import { useNavigate } from "react-router-dom";

function RoomCard({ room }) {
  const navigate = useNavigate(); // ĐƯỢC ĐẶT VÀO TRONG COMPONENT

  const handleCardClick = () => {
    // Chuyển hướng sang trang chi tiết phòng dùng room.id
    navigate(`/room/${room.id}`);
  };

  return (
    <div 
      className="room-card" 
      onClick={handleCardClick}
      style={{ cursor: "pointer" }}
    >
      <div className="room-card__image-wrapper">
        <img
          src={room.hinhAnh}
          alt={room.tenPhong}
          className="room-card__image"
        />

        {/* Thêm e.stopPropagation() để bấm nút tim không bị nhảy sang trang chi tiết */}
        <button 
          className="room-card__heart" 
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            // Xử lý thả tim ở đây nếu có
          }}
        >
          ♡
        </button>
      </div>

      <div className="room-card__content">
        <div className="room-card__title-row">
          <h3>{room.tenPhong}</h3>
          <span>★ {room.danhGia || 4.8}</span>
        </div>

        <p className="room-card__location">
          {room.khach?.tenViTri || "Việt Nam"}
        </p>

        <p className="room-card__description">
          Phòng nghỉ đẹp, tiện nghi và thoải mái cho kỳ nghỉ của bạn.
        </p>

        <div className="room-card__price">
          <strong>
            {Number(room.giaTien || 0).toLocaleString("vi-VN")} ₫
          </strong>
          <span> / đêm</span>
        </div>
      </div>
    </div>
  );
}

export default RoomCard;