import { createBrowserRouter } from "react-router";
import App from "./App";
import Home from "./routes/Home";
import Detail from "./routes/Detail";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "movie/:id",
        Component: Detail,
      },
    ],
  },
]);

export default router;
