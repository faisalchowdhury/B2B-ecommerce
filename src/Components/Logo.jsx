import React, { useContext } from "react";
import logo from "../assets/logo.png";
import logoDark from "../assets/logo-dark.png";
import { ThemeContext } from "../Context/ThemeContext";
const Logo = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <div className="flex items-baseline gap-1">
      <img src={!darkMode ? logo : logoDark} className="w-[150px]" alt="" />
    </div>
  );
};

export default Logo;
