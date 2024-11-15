import { RouterProvider } from "react-router-dom";
import router from "./FrontOffice/Routes";

const App = () => {
  const isAuthenticated = !!localStorage.getItem("token");

  return <RouterProvider router={router} />;
};

export default App;
