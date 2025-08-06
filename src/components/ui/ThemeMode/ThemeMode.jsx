import { FaMoon } from "react-icons/fa";
import { IoIosSunny } from "react-icons/io";
import useThemeContext from "../../../hooks/useThemeContext";

const ThemeMode = () => {
  const { isDarkMode, toggleTheme } = useThemeContext();

  return (
    <button>
      {isDarkMode ? (
        <IoIosSunny
          title="Light Mode"
          size={24}
          className="text-primary"
          onClick={() => toggleTheme(false)}
        />
      ) : (
        <FaMoon
          title="Dark Mode"
          size={20}
          className="text-primary"
          onClick={() => toggleTheme(true)}
        />
      )}
    </button>
  );
};

export default ThemeMode;
