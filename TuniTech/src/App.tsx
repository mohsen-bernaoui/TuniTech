// App.jsx
import { RouterProvider } from "react-router-dom";
import router from "./FrontOffice/Routes";
import { UserProvider } from "./context/userContext";

const App = () => {
  return (
    <UserProvider>
      {" "}
      {/* Wrap the RouterProvider with UserProvider */}
      <RouterProvider router={router} />
    </UserProvider>
  );
};

export default App;
