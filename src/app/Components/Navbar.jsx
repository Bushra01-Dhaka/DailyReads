"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    // { name: "Home", href: "/" },
    // { name: "Technology", href: "/category/technology" },
    // { name: "Fashion", href: "/category/fashion" },
    // { name: "Food", href: "/category/food" },
    // { name: "Health", href: "/category/health" },
    // { name: "Fitness", href: "/category/fitness" },
    // { name: "Media", href: "/category/media" },
    { name: "Blogs", href: "/category/blogs" },
      {name: "About", href: "/category/aboutUS"},
    { name: "Contact", href: "/category/contact" },
    { name: "Login", href: "/category/login" },
    { name: "Register", href: "/category/register" },
    {name: "Contact Us", href: "/category/contactUs"},
  ];

  return (
    <header className="w-full md:max-w-screen-2xl mx-auto border-b bg-white lg:px-20">
      <nav className="px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-gray-900">
          Daily<span className="text-black">Reads</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6 text-gray-700">
          {navLinks.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                className="hover:text-black transition"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-gray-800"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-white">
          <ul className="flex flex-col px-6 py-4 gap-4 text-gray-700">
            {navLinks.map((link, index) => (
              <li key={index}>
                <Link
                  href={link.href}
                  className="block hover:text-black transition"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
