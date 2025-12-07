import ReactDOM from "react-dom/client";
import App from "./App";
import Login from "./Login";
import { Toaster } from "react-hot-toast";

const token = localStorage.getItem("token");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <>
    <Toaster />
    {token ? <App /> : <Login />}
  </>
);
