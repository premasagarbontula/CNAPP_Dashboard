import { useState } from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

const Layout = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <>
      <Navbar
        onAddWidget={() => setActiveCategory("CSPM")}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <Outlet
        context={{
          searchQuery,
          activeCategory,
          setActiveCategory,
        }}
      />
    </>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
        handle: { breadcrumb: "Home" },
      },
      {
        path: "dashboard-v2",
        element: <Dashboard />,
        handle: { breadcrumb: "Dashboard V2" },
      },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
