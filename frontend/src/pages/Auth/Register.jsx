import React, { useState, useContext } from "react";
import Lottie from "lottie-react";
import registerAnimation from "../../animations/register.json";
import "./auth.css";
import { AuthContext } from "../../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

const LottieComponent = Lottie.default || Lottie;

function Register() {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClick = async () => {
    setError("");
    if (!formData.userName || !formData.email || !formData.password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      const res = await register(formData.userName, formData.email, formData.password);
      if (res.success) {
        navigate("/");
      } else {
        setError(res.message || "Registration failed");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container">
        <div className="left">
          <LottieComponent animationData={registerAnimation} loop={true} />
        </div>
        <div className="right">
          <h1>Register</h1>
          
          {error && <div className="error-message-box">{error}</div>}

          <div className="input-container">
            <input 
              onChange={handleChange}
              value={formData.userName}
              type="text" 
              placeholder="Enter UserName" 
              name="userName" 
              disabled={loading}
              className="auth-input"
            />
          </div>
          <div className="input-container">
            <input 
              onChange={handleChange}
              value={formData.email}
              type="email" 
              placeholder="Enter Your Email" 
              name="email" 
              disabled={loading}
              className="auth-input"
            />
          </div>
          <div className="input-container">
            <input
              onChange={handleChange}
              value={formData.password}
              type={showPassword ? "text" : "password"}
              placeholder="Create Your Password"
              name="password"
              disabled={loading}
              className="auth-input password-input"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                color: "#64748b",
                userSelect: "none"
              }}
            >
              {showPassword ? <VisibilityOff style={{ fontSize: "1.2rem" }} /> : <Visibility style={{ fontSize: "1.2rem" }} />}
            </span>
          </div>

          <button onClick={handleClick} disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
          <div className="auth-toggle-link">
            Already have an account? <Link to="/login">Sign in</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
