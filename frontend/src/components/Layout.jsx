import React, { useContext } from "react";
import { AppProvider } from "@toolpad/core/AppProvider";
import { DashboardLayout } from "@toolpad/core/DashboardLayout";

import { GetNavigation } from "./GetNavigation";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

function Layout() {
  const { user } = useContext(AuthContext);
  const NAVIGATION = GetNavigation(user?.role);
  const location = useLocation();
  const navigate = useNavigate();

  const router = {
    pathname: location.pathname,
    navigate: (path) => navigate(path),
  };

  const dashboardTitle = user && user.role === "admin" 
    ? "Smart Campus (Admin Access)" 
    : "Smart Campus (Student Access)";

  return (
    <AppProvider
      navigation={NAVIGATION}
      router={router}
      branding={{ title: dashboardTitle, logo: <></> }}
    >
      <DashboardLayout>
        <Outlet />
      </DashboardLayout>
    </AppProvider>
  );
}

export default Layout;
