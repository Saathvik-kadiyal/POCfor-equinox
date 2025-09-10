import React, { lazy } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slice/authSlice.js";
import "./NavBarStyle.css";
const ButtonBox = lazy(()=>import('../atoms/ButtonBox.jsx'))

const NavBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLogin = useSelector((state) => state.auth.isLogin);

  const handleLogout = () => {
    console.log("logout")
    dispatch(logout());
    navigate("/login"); 
  };

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <nav style={{ padding: "1em", borderBottom: "1px solid #ccc" }}>
      <div>
        <NavLink
          className={({ isActive }) => `link ${isActive ? "active" : ""}`}
          to="/home"
          style={{ marginRight: "1em" }}
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) => `link ${isActive ? "active" : ""}`}
          to="/product"
          style={{ marginRight: "1em" }}
        >
          Product
        </NavLink>
        <NavLink
          className={({ isActive }) => `link ${isActive ? "active" : ""}`}
          to="/contact"
          style={{ marginRight: "1em" }}
        >
          Contact
        </NavLink>
        <NavLink
          className={({ isActive }) => `link ${isActive ? "active" : ""}`}
          to="/wishlist"
          style={{ marginRight: "1em" }}
        >
          Wishlist
        </NavLink>
      </div>

      {isLogin ? (
        <ButtonBox color="red" onClick={handleLogout}>
          Logout
        </ButtonBox>
      ) : (
        <ButtonBox color="green" onClick={handleLogin}>
          Login
        </ButtonBox>
      )}
    </nav>
  );
};

export default NavBar;
