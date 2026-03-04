import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router";
import UpdateTask from "./components/UpdateTask";
const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/update",
    Component: UpdateTask,
  },
]);
createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
