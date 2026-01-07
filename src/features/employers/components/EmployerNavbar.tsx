import Link from "next/link";
import React from "react";

const EmployerNavbar = () => {
  const navbarOptions = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Jobs",
      href: "/jobs",
    },
    {
        name: " Employers",
        href: "/employers",
      },
      {
        name: "Dashboard",
        href: "/employer-dashboard",
      },
  ];
  return (
    <div className=" p-3   fixed top-0 left-0 right-0  z-50 bg-gray-100">
      <header className="container mx-auto flex justify-between items-center">
        <nav className="lg:pl-60">
          <ul className="flex space-x-6">
            {navbarOptions.map((option, index) => {
              return (
                <li key={index}>
                  <Link href={option.href}>{option.name}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
    </div>
  );
};

export default EmployerNavbar;
