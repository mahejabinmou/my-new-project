import { Outlet } from "react-router-dom";
import ThemeProvider from "../context/ThemeProvider";

const RootLayout = () => {
  return (
    <div className="bg-bg-secondary">
      <Outlet />
    </div>
  );
};

export default RootLayout;
