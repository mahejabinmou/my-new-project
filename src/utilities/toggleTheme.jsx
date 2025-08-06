import { FaMoon } from "react-icons/fa";
import { IoIosSunny } from "react-icons/io";
import useThemeStore from "../store/useThemeStore";

const ThemeSwitcher = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();

  return (
    <button>
      {isDarkMode ? (
        <IoIosSunny
          title="Toggle Light Mode"
          className="text-primary size-6"
          onClick={() => toggleTheme(false)}
        />
      ) : (
        <FaMoon
          title="Toggle Dark Mode"
          className="text-primary size-6"
          onClick={() => toggleTheme(true)}
        />
      )}
    </button>
  );
};

export default ThemeSwitcher;
