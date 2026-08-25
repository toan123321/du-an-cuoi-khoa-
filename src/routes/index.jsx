import { BrowserRouter, Route, Routes } from "react-router-dom";

import Header from "../components/Header/Header";
import SearchBar from "../components/SearchBar/SearchBar";

import Booking from "../pages/Booking/Booking";
import Favorites from "../pages/Favorites/Favorites";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Profile from "../pages/Profile/Profile";
import Register from "../pages/Register/Register";
import RoomDetail from "../pages/RoomDetail/RoomDetail";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>

        {/* TRANG CHỦ */}
        <Route
          path="/"
          element={
            <>
              <SearchBar />
              <Home />
            </>
          }
        />

        {/* ĐĂNG NHẬP */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* ĐĂNG KÝ */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* CHI TIẾT PHÒNG */}
        <Route
          path="/room/:id"
          element={<RoomDetail />}
        />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/profile" element={<Profile />} />
        <Route
  path="/booking"
  element={<Booking />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;