import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaUserCircle, FaUserShield, FaShoppingCart, FaBlog } from "react-icons/fa";


function Navbar() {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

  const commonLinks = [
    { title: "Home", link: "/" },
    { title: "About Us", link: "/about-us" },
    { title: "All Books", link: "/all-books" },
  ];

  if (isLoggedIn && role === "admin") {
    commonLinks.push({ link: "/profile" });
  }

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between px-24 py-4 font-bold text-white bg-teal-800 shadow-md">
      {/* Left - Logo */}
      <Link to="/" className="flex items-center">
        <h1 className="flex items-center gap-2 text-3xl font-semibold">
          <FaBlog /> Bookmedia
        </h1>
      </Link>

      {/* Right - Nav & Auth */}
      <div className="flex items-center gap-6">
        {/* Nav Links */}
        <div className="flex items-center gap-10">
          {commonLinks.map((item, i) => (
            <Link
              key={i}
              to={item.link}
              className="transition-all duration-300 hover:underline underline-offset-12 "
            >
              {item.title}
            </Link>
          ))}

          {isLoggedIn && (
            <>
              <Link
                to="/cart"
                className="text-2xl transition hover:text-yellow-400"
              >
                <FaShoppingCart />
              </Link>

              <Link
                to="/profile"
                className="text-2xl transition hover:text-yellow-400"
              >
                {role === "admin" ? <FaUserShield /> : <FaUserCircle />}
              </Link>
            </>
          )}
        </div>

        {/* Auth Buttons */}
        {!isLoggedIn && (
          <div className="flex gap-4 ml-4">
            <Link
              to="/Login"
              className="px-3 py-1 transition border border-white rounded hover:bg-blue-600 hover:text-white"
            >
              Login
            </Link>
            <Link
              to="/Signup"
              className="px-3 py-1 text-white transition bg-blue-700 rounded hover:bg-black"
            >
              SignUp
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
