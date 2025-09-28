import { createBrowserRouter } from "react-router-dom";

import Login from "../Components/Login";
import Browse from "../Components/Browse";


const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/browse",
    element: <Browse />,
  },
]);

export default appRouter;
