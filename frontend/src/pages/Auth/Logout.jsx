import React, { useContext, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";

const Logout = () => {
  const { logout } = useContext(AuthContext);

  useEffect(() => {
    logout();
  }, [logout]);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "60vh",
      color: "#64748b",
      fontFamily: "'Outfit', sans-serif"
    }}>
      <div className="spinner" style={{
        width: "50px",
        height: "50px",
        border: "3px solid rgba(99, 102, 241, 0.1)",
        borderTop: "3px solid #6366f1",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        marginBottom: "20px"
      }}></div>
      <p style={{ fontSize: "1.1rem", fontWeight: "500" }}>Signing out safely...</p>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Logout;
