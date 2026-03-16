import { useState } from "react";
import { RiMenu2Line, RiCloseLine } from "react-icons/ri";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  return (
    <nav className="w-full top-0 left-0 z-50  "> 
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 lg:px-20 py-6">

        {/* LOGO */}
        <div className="text-2xl font-extrabold text-white tracking-wide">
          <a href="#home">
            Zubia<span className="text-purple-600">.</span>
          </a>
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center  space-x-8 text-white font-medium">
          <li>
            <a href="#Home" className="hover:text-purple-600 transition duration-300">
              Home
            </a>
          </li>
          <li>
            <a href="#About" className="hover:text-purple-600  transition duration-300">
              About
            </a>
          </li>
          <li>
            <a href="#Experience" className="hover:text-purple-600  transition duration-300">
              Skills
            </a>
          </li>
          <li>
            <a href="#Projects" className="hover:text-purple-600  transition duration-300">
              Projects
            </a>
          </li>

          {/* CTA */}
          <li>
            <a
              href="#Contact"
              className="ml-4 px-5 py-2 border-2  text-white font-semibold shadow-md hover:bg-purple-300 hover:scale-105 transition-all duration-300"
            >
              Hire Me
            </a>
          </li>
        </ul>

        {/* MOBILE ICON */}
        <div className="md:hidden text-gray-800">
          {menu ? (
            <RiCloseLine size={30} onClick={() => setMenu(false)} />
          ) : (
            <RiMenu2Line size={30} onClick={() => setMenu(true)} />
          )}
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      {menu && (
        <div className="md:hidden shadow-lg px-6 py-6 space-y-6 text-center font-medium text-white animate-fadeIn">

          <li className="list-none"><a href="#Home" onClick={() => setMenu(false)}>Home</a></li>
          <li className="list-none"><a href="#About" onClick={() => setMenu(false)}>About</a></li>
          <li className="list-none"><a href="#Experience" onClick={() => setMenu(false)}>Skills</a></li>
          <li className="list-none"><a href="#Projects" onClick={() => setMenu(false)}>Projects</a></li>

          <a
            href="#Contact"
            onClick={() => setMenu(false)}
            className="inline-block mt-2 px-8 py-3 border-2 border-purple-600 text-white font-semibold hover:bg-purple-600 transition-colors duration-300"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;