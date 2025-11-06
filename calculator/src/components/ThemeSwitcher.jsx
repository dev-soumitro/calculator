import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { HiMiniComputerDesktop } from "react-icons/hi2";

const ThemeSwitcher = () => {
  const rootElement = document.querySelector("#root");
  const savedTheme = localStorage.getItem("theme");
  const [themeOf, setThemeOf] = useState(savedTheme || "system");

  const [isSystemTheme, setIsSystemTheme] = useState(false);
  //set system theme
  const setSystemTheme = (isThemeOfSystem = false) => {
    if (isThemeOfSystem && true) {
      // console.log(isThemeOfSystem)
      setIsSystemTheme(isThemeOfSystem);
    }
    localStorage.setItem("theme", "system");
    setThemeOf("system");
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (isDark) {
      rootElement.className = "dark";
      console.log("dark", isDark);
      // localStorage.setItem('theme', 'dark')
      // alert('dark')
    } else {
      // localStorage.setItem('theme', 'light')
      console.log(isDark);
      rootElement.className = "light";
      // alert('ligt')
    }
  };

  // update real time theme on change device theme
  useEffect(() => {
    const themeMedia = window.matchMedia("(prefers-color-scheme: dark)");

    if (isSystemTheme) {
      themeMedia.addEventListener("change", setSystemTheme);
      return () => themeMedia.removeEventListener("change", setSystemTheme);
    }
    // alert(isSystemTheme)
  }, [isSystemTheme]);

  //save theme if there is theme in localstoreage
  useEffect(() => {
    if (!savedTheme || savedTheme == undefined || savedTheme == null) {
      localStorage.setItem("theme", "system");
      setThemeOf("system");
      // setSystem theme
      setSystemTheme(true);
    } else {
      switch (savedTheme) {
        case "system":
          setSystemTheme();
          setThemeOf("system");
          break;
        case "dark":
          useTheme("dark");
          break;
        case "light":
          useTheme("light");
          break;
        default:
          console.log("theme is set !");
      }
    }
  }, []);

  const useTheme = (theme) => {
    setIsSystemTheme(false);
    rootElement.className = theme;
    setThemeOf(theme);
    localStorage.setItem("theme", theme);
  };

  return (
    <div className="mb-5 flex items-center justify-center">
      <div className="flex items-center gap-5 rounded-full bg-(--light-200) px-3 py-1 dark:bg-(--dark-200)">
        <div
          title="light"
          onClick={() => useTheme("light")}
          className={`cursor-pointer ${
            themeOf == "light" ? "text-(--primary)" : "text-(--dark-300)"
          }`}
        >
          <FiSun size={20} />
        </div>
        <div
          title="dark"
          onClick={() => useTheme("dark")}
          className={`cursor-pointer ${
            themeOf == "dark" ? "text-(--primary)" : "text-(--dark-300)"
          }`}
        >
          <FiMoon size={20} />
        </div>
        <div
          title="system"
          onClick={() => setSystemTheme(true)}
          className={`cursor-pointer ${
            themeOf == "system" ? "text-(--primary)" : "text-(--dark-300)"
          }`}
        >
          <HiMiniComputerDesktop size={20} />
        </div>
      </div>
    </div>
  );
};

export default ThemeSwitcher;
