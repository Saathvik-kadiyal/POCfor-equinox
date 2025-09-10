import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import InputField from "../atoms/InputField.jsx";
import { loginUser } from "../store/slice/authSlice.js";
import ButtonBox from "../atoms/ButtonBox.jsx";
import "./loginStyle.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({
    username: null,
    password: null,
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isLogin = useSelector((state) => state.auth.isLogin);
  const authError = useSelector((state) => state.auth.error);
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    if (isLogin) {
      navigate("/home");
    }
  }, [isLogin, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!form.username) newErrors.username = "Username is required";
    if (!form.password) newErrors.password = "Password is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      dispatch(loginUser(form));
    }
  };

  return (
    <>
      {authError && <p style={{ color: "red" }}>{authError}</p>}
      <div className="formDiv">
        <form onSubmit={handleLogin}>
          <InputField
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            type="text"
            error={errors.username}
            placeholder="Enter username"
          />
          <InputField
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            type="password"
            error={errors.password}
            placeholder="Enter password"
          />
          <ButtonBox type="submit" color="blue">
            {authStatus === "loading" ? "Logging in..." : "Login"}
          </ButtonBox>
        </form>
      </div>
    </>
  );
};

export default Login;
