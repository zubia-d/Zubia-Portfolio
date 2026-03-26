import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative">
      {/* MAIN CONTAINER */}
      <div className="relative max-w-6xl mt-20 p-12 border border-white w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* LEFT SIDE — TEXT */}
        <div className="text-center md:text-left flex-1">
          <h2 className="text-4xl md:text-3xl font-mono font-bold mb-6 leading-tight text-white">
            Hi, I'm <span className="text-purple-600">ZUBIA GHULAMULLAH, </span>
            {"  "} a passionate <span className="text-purple-600  ">Web Developer </span>{" "}
          </h2>

          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl">
            I specialize in creating dynamic and beautiful web pages. I have been in the field for nearly 2+ years, and have been learning continuously. 
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="px-6 py-3 bg-purple-600 hover:bg-white text-white hover:text-black shadow-lg transition duration-300 font-bold">
              <a href="/zubia-ghulamullah-resume.pdf" download className=" ">
                Download Resume
              </a>
            </button>

            <button className="px-6 py-3 border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white transition duration-300 font-bold">
              <a href="#Contact">CONTACT ME!</a>
            </button>
          </div>
        </div>

        {/* RIGHT SIDE — IMAGE */}
        <div className="flex-1 flex justify-center">
          <img
            src="./me.jpeg"
            alt="Profile"
            className="w-72 md:w-96 shadow-xl"
          />
        </div>

        {/* OVERLAPPING SMALL BOX */}
        {/* OVERLAPPING SMALL BOX */}
        <div
          className="absolute bg-white text-black font-serif border px-6 py-3 w-[90%] max-w-sm shadow-2xl -bottom-12 left-1/2 transform -translate-x-1/2
  md:-bottom-6 md:left-10 md:translate-x-0
"
        >
          <p className="font-semibold text-md text-purple-900 text-center md:text-left">
            Currently building Portfolio and diving in deep concepts.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
