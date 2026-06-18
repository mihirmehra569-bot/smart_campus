import Layout from "./components/Layout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Lectures from "./pages/Lectures";
import Attendence from "./pages/Attendence";
import TimeTable from "./pages/TimeTable";
import Notice from "./Notice";
import Events from "./Events";

import Feedback from "./components/Feedback";
import Assignments from "./pages/Assignments";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute>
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
      ],
    },
    {
      path: "/login",
      element: <Login/>
    }
    ,{
      path: "/register",
      element: <Register/>
    }
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
