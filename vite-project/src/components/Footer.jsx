import { CiLinkedin, CiInstagram } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className=" text-white px-6 md:px-2 py-2">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto flex justify-end">

        {/* Media Box */}
        <div className="  py-2 w-80  flex flex-col items-center">

          <h1 className="font-bold text-lg mb-7 text-center">
            MEDIA
          </h1>

          <div className="flex justify-center gap-6">

            <a
              href="https://www.linkedin.com/in/zubia-ghulamullah-757b85336/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-500 transition duration-300"
            >
              <CiLinkedin size={30} />
            </a>

            <a
              href="https://github.com/zubia-d"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-500 transition duration-300"
            >
              <FaGithub size={28} />
            </a>

            <a
              href="https://www.instagram.com/zubiaaaaa_a/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-500 transition duration-300"
            >
              <CiInstagram size={30} />
            </a>

          </div>
        </div>
      </div>

      {/* Bottom Center Text */}
      <div className="mt-10 text-center border-t border-gray-700 pt-6">
        <h3 className="font-mono text-sm md:text-base">
          © 2026 Zubia Ghulamullah — All rights reserved.
        </h3>
      </div>

    </footer>
  );
};

export default Footer;