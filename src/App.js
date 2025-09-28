import { Provider } from "react-redux";
import appStore from "./Utils/appStore";
import { RouterProvider } from "react-router-dom";
import appRouter from "./Utils/router"
import Body from "./Components/Body";

function App() {
  return (
    <Provider store={appStore}>
      {/* Body handles auth only */}
      <Body />

      {/* RouterProvider with routes defined externally */}
      <RouterProvider router={appRouter} />
    </Provider>
  );
}

export default App;
