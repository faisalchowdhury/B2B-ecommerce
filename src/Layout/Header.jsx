import React, { useContext, useState, useEffect } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { ThemeContext } from "../Context/ThemeContext";
import { Tooltip } from "react-tooltip";
import { Toaster } from "react-hot-toast";
import { MdDarkMode, MdOutlineShoppingBag } from "react-icons/md";
import { CiLight } from "react-icons/ci";
import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaYoutube,
} from "react-icons/fa";
import Logo from "../Components/Logo";

const Header = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = () => setIsOpen(!isOpen);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const MenuLinks = (
    <>
      <NavLink
        to="/"
        onClick={() => setIsOpen(false)}
        className="hover:text-primary">
        Home
      </NavLink>
      <NavLink
        to="/categories"
        onClick={() => setIsOpen(false)}
        className="hover:text-primary">
        Categories
      </NavLink>
      <NavLink
        to="/products"
        onClick={() => setIsOpen(false)}
        className="hover:text-primary">
        All Products
      </NavLink>
      {user && (
        <>
          <NavLink
            to="/add-product"
            onClick={() => setIsOpen(false)}
            className="hover:text-primary">
            Add Product
          </NavLink>
          <NavLink
            to="/my-products"
            onClick={() => setIsOpen(false)}
            className="hover:text-primary">
            My Products
          </NavLink>
          <NavLink
            to="/cart"
            onClick={() => setIsOpen(false)}
            className="hover:text-primary">
            Cart
          </NavLink>
          <NavLink
            to="/my-orders"
            onClick={() => setIsOpen(false)}
            className="hover:text-primary">
            Orders
          </NavLink>
        </>
      )}
      <NavLink
        to="/about"
        onClick={() => setIsOpen(false)}
        className="hover:text-primary">
        Who we are?
      </NavLink>
    </>
  );

  return (
    <>
      <Toaster />
      {/* Top Contact Bar */}
      <div
        className={`${
          darkMode ? "bg-gray-900" : "bg-black"
        } text-white text-sm`}>
        <div className="max-w-[1400px] mx-auto flex justify-between items-center px-4 py-2">
          <div className="flex gap-4 flex-wrap">
            <span className="flex items-center gap-1 text-[12px] sm:text-sm">
              <FaEnvelope /> info@leomin.com
            </span>
            <span className="flex items-center gap-1 text-[12px] sm:text-sm">
              <FaPhone /> +01010152112
            </span>
          </div>
          <div className="flex gap-3 text-[12px] sm:text-sm">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        } shadow sticky top-0 z-50`}>
        <div className="max-w-[1400px] mx-auto flex justify-between items-center px-4 py-3">
          {/* Logo */}
          <Link to="/">
            <Logo />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-6 font-medium">
            {MenuLinks}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="btn btn-ghost btn-circle hidden sm:block">
              <MdOutlineShoppingBag size={22} />
            </Link>
            {user ? (
              <div className="flex items-center gap-2">
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-8 h-8 rounded-full cursor-pointer tooltip-anchor"
                />
                <Tooltip anchorSelect=".tooltip-anchor">
                  {user.displayName}
                </Tooltip>
                <button
                  onClick={logoutUser}
                  className="btn btn-sm md:btn-md btn-primary border-1 border-primary text-white rounded-full">
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden lg:flex items-center gap-2">
                <Link
                  to="/login"
                  className="btn btn-sm md:btn-md btn-primary border-1 border-primary text-white rounded-full">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn btn-sm md:btn-md btn-secondary border-1 rounded-full">
                  Register
                </Link>
              </div>
            )}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="btn btn-ghost btn-circle">
              {darkMode ? <CiLight size={22} /> : <MdDarkMode size={22} />}
            </button>
            {/* Hamburger */}
            <button
              onClick={toggleDrawer}
              className="btn btn-ghost btn-circle lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`fixed inset-0 z-40 lg:hidden transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}>
          {/* Backdrop */}
          <div onClick={toggleDrawer} className={`absolute inset-0 `}></div>

          {/* Drawer Content */}
          <div
            className={`absolute right-0 top-0 h-full w-64 p-6 flex flex-col gap-4 ${
              darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
            } shadow-lg`}>
            {/* Close button */}
            <button
              onClick={toggleDrawer}
              className="self-end btn btn-ghost btn-sm">
              ✕
            </button>
            <div className="flex flex-col gap-4 font-medium">{MenuLinks}</div>
            {!user ? (
              <>
                <Link
                  to="/login"
                  onClick={toggleDrawer}
                  className="btn btn-primary border-none text-white">
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={toggleDrawer}
                  className="btn btn-secondary border-none">
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  logoutUser();
                  toggleDrawer();
                }}
                className="btn btn-primary border-node text-white">
                Logout
              </button>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
