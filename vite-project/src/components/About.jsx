import { FaUserGraduate, FaCode, FaRocket } from "react-icons/fa";

export default function About() {
  return (
    <section className="flex flex-col items-center px-6 md:px-12 lg:px-20 py-20 text-white">

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-16 uppercase">
        Want to Know Me More? 
      </h1>

      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-center gap-16">

        {/* LEFT — Timeline Section */}
        <div className="relative md:w-1/2">

          {/* Vertical Line */}
          <div className="absolute left-5 top-0 h-full w-0.5 bg-purple-600"></div>

          {/* Item 1 */}
          <div className="relative flex items-start gap-6 mb-12">
            <div className="z-10 bg-purple-600 p-3 rounded-full">
              <FaUserGraduate size={20} />
            </div>

            <div>
              <h2 className="text-2xl font-semibold  mb-2">
                Software Engineering Student
              </h2>
              <p className="text-gray-400 leading-relaxed">
                Currently pursuing a degree in Software Engineering, gaining a strong foundation in core concepts of Programming, Software Designing, Architectures and software development principles.  
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="relative flex items-start gap-6 mb-12">
            <div className="z-10 bg-purple-600 p-3 rounded-full">
              <FaCode size={20} />
            </div>

            <div>
              <h2 className="text-2xl font-semibold  mb-2">
                Web Developer
              </h2>
              <p className="text-gray-400 leading-relaxed">
                A selfmade web developer with a passion for creating dynamic and beautiful websites using React, Tailwind CSS, Express and MongoDB/MySQL.  
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="relative flex items-start gap-6">
            <div className="z-10 bg-purple-600 p-3 rounded-full">
              <FaRocket size={20} />
            </div>

            <div>
              <h2 className="text-2xl font-semibold  mb-2">
                Continuous Learner
              </h2>
              <p className="text-gray-400 leading-relaxed">
                Always exploring new tools, frameworks and improving my
                skills to stay ahead in the tech world. I am currently diving deep into Cloud Computing and DevOps concepts to expand my expertise.
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT — Bigger Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="./about.png"
            alt="About me illustration"
            className="rounded-3xl shadow-2xl border border-gray-700 w-96 md:w-3xl "></img>
        </div>

      </div>

    </section>
  );
}