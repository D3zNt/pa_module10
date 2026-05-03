"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export const Navbar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (Math.abs(currentScrollY - lastScrollY) < 40) return;

      if (currentScrollY > lastScrollY) {
        setShow(false); 
      } else {
        setShow(true); 
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 bg-[#1a0f24] shadow-md transition-transform duration-300 ${
        show ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link href="/" className="hover:text-[#CBE896] transition-colors" >Nicolas Chriscia</Link>

        <div className="hidden md:flex space-x-4 text-white">
          <Link href="/" className="hover:text-[#CBE896] transition-colors" >Profile</Link>
          <Link href="/" className="hover:text-[#CBE896] transition-colors">Home</Link>
          <Link href="#about" className="hover:text-[#CBE896] transition-colors">Contact</Link>
          <Link href="#franchise" className="hover:text-[#CBE896] transition-colors">About Me</Link>
        </div>

        
        
    
      </div>
    </nav>
  );
};