import Layout from "./components/Layout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Attendence from "./pages/Attendence";
import TimeTable from "./pages/TimeTable";
import Notice from "./Notice";
import Events from "./Events";
import Feedback from "./components/Feedback";
import Assignments from "./pages/Assignments";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Logout from "./pages/Auth/Logout";
import Lectures from "./pages/Lectures";
import AdminLectures from "./pages/AdminLectures";
import AdminAttendence from "./pages/AdminAttendence";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute studentOnly={true}>
          <Layout />
        </ProtectedRoute>
      ),
      children: [
        {
          path: "/",
          element: <Lectures />,
        },
        {
          path: "/attendence",
          element: <Attendence />,
        },
        {
          path: "/time-table",
          element: <TimeTable />,
        },
        {
          path: "/notice",
          element: <Notice />,
        },
        {
          path: "/events",
          element: <Events />,
        },
        {
          path: "/assignments",
          element: <Assignments />,
        },
        {
          path: "/feedback",
          element: <Feedback />,
        },
        {
          path: "/logout",
          element: <Logout />,
        },
      ],
    },
    {
      path: "/admin",
      element: (
        <ProtectedRoute adminOnly={true}>
          <Layout />
        </ProtectedRoute>
      ),
      children: [
        {
          path: "/admin",
          element: <AdminLectures />,
        },
        {
          path: "/admin/attendence",
          element: <AdminAttendence />,
        },
        {
          path: "/admin/notice",
          element: <Notice />,
        },
        {
          path: "/admin/events",
          element: <Events />,
        },
        {
          path: "/admin/feedback",
          element: <Feedback />,
        },
        {
          path: "/admin/logout",
          element: <Logout />,
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
