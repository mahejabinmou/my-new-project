import { useContext } from "react";
import { ThemeContext } from "../context/ThemeProvider";

// import { ThemeContext } from "../contexts/ThemeProvider";

const useThemeContext = () => {
  const data = useContext(ThemeContext);
  return data;
};

export default useThemeContext;
