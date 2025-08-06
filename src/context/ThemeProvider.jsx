import React, { createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const ThemeContext = createContext(null);

const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Get the theme from localStorage or body data-attribute on mount
    const selectedTheme =
      localStorage.getItem("selectedTheme") ||
      document.body.getAttribute("data-theme");

    if (selectedTheme === "dark") {
      setIsDarkMode(true);
      document.body.setAttribute("data-theme", "dark");
    } else {
      setIsDarkMode(false);
      document.body.setAttribute("data-theme", "light");
    }
  }, []);

  const toggleTheme = (checked) => {
    setIsDarkMode(checked);
    if (checked) {
      document.body.setAttribute("data-theme", "dark");
      localStorage.setItem("selectedTheme", "dark");
    } else {
      document.body.setAttribute("data-theme", "light");
      localStorage.setItem("selectedTheme", "light");
    }
  };

  const themeData = {
    isDarkMode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={themeData}>{children}</ThemeContext.Provider>
  );
};

export default ThemeProvider;
