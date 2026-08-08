import { createContext, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContext } from "./ToastContext";
import { useLoader } from "./LoaderContext";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const { setMsg } = useContext(ToastContext);
  const { showLoader, hideLoader } = useLoader();
  const API_URL = import.meta.env.VITE_API_URL;
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const signup = async (username, email, password, confirmPassword) => {
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          email: email,
          password: password,
        }),
      });

      const json = await response.json();

      console.log(json);

      if (json.success) {
        localStorage.setItem("token", json.authToken);
      } else {
        setMsg(json.message);
        setTimeout(() => setMsg(null), 2000);
      }

      return json;
    } catch (err) {
      console.error("Signup error:", err);
    }
  };

  const login = async (username, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/signin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      const json = await response.json();

      console.log(json);

      if (json.success) {
        localStorage.setItem("token", json.authToken);
      } else {
        setMsg(json.message);
        setTimeout(() => setMsg(null), 2000);
      }

      return json;
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  const logout = async () => {
    try {
      const response = await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authToken: localStorage.getItem("token"),
        },
      });

      const json = await response.json();

      if (json.success) {
        localStorage.removeItem("token");
        navigate("/auth");
      } else {
        setMsg(json.message);
        setTimeout(() => setMsg(null), 2000);
      }

      return json;
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUser = async () => {
    try {
      showLoader();
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/auth");
        return;
      }

      const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
          authToken: token,
        },
      });

      const json = await response.json();

      if (json.success) {
        setUser(json.user);
      } else {
        localStorage.removeItem("token");
        navigate("/auth");
      }
    } catch (error) {
      console.log(error);
      navigate("/auth");
    } finally {
      hideLoader();
    }
  };

  return (
    <AuthContext.Provider
      value={{ signup, login, logout, fetchUser, user }}
    >
      {children}
    </AuthContext.Provider>
  );
};
