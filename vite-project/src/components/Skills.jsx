import { FaHtml5, FaCss3Alt, FaBootstrap, FaReact, FaGitAlt, FaGithub, FaWordpress, FaAws, FaLinux  } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { RiTailwindCssFill, RiNodejsLine } from "react-icons/ri";
import { TbBrandCpp } from "react-icons/tb";
import { DiMysql } from "react-icons/di";
import { SiExpress,  SiMongodb } from "react-icons/si";

// Clean JSON (icon + name only)
const skills = [
  { icon: <FaHtml5 color="#E34F26" size={50} />, name: "HTML", description: "Experienced in Building clean, semantic, and accessible web structures that form the foundation of modern websites." },
  { icon: <FaCss3Alt color="#2965f1" size={50} />, name: "CSS", description: "Created responsive, visually appealing layouts that adapt seamlessly across all devices" },
  { icon: <IoLogoJavascript color="#f7df1e" size={50} />, name: "JavaScript", description: "Developeddynamic and interactive web experiences that enhance user engagement." },
  { icon: <FaReact color="#61DBFB" size={50} />, name: "React", description: "Experienced in building fast, scalable, and interactive user interfaces with component-based architecture." },
   { icon: <RiNodejsLine color="#68A063" size={50} />, name: "Node.js", description: "Experienced in building scalable backend applications using JavaScript on the server side." },
   { icon: <SiExpress color="white" size={50} />, name: "Express.js", description: "Knowledgeable in creating fast and minimal backend APIs and web applications with Express.js." },
  { icon: <SiMongodb color="#4DB33D" size={50} />, name: "MongoDB", description: "Manage flexible and scalable NoSQL databases for modern web applications." },
  { icon: <RiTailwindCssFill color="#38bdf8" size={50} />, name: "Tailwind CSS", description: "Proficient in using Tailwind CSS for rapid UI development." },
  { icon: <FaBootstrap color="#7952b3" size={50} />, name: "Bootstrap", description: "Knowledgeable in using Bootstrap for creating responsive web designs." },
  
  { icon: <TbBrandCpp color="#00599C" size={50} />, name: "C++", description: "Proficient in C++ programming and software development." },
  { icon: <DiMysql color="#00758F" size={50} />, name: "MySQL", description: "Designed and managed structured databases for reliable and optimized data storage" },
  { icon: <FaGitAlt color="#f1502f" size={50} />, name: "Git", description: "Track, manage, and collaborate on code efficiently using distributed version control." },
  { icon: <FaGithub color="white" size={50} />, name: "GitHub", description: "Collaborate on projects, manage repositories, and maintain clean development workflows." },
  { icon: <FaWordpress color="#21759b" size={50} />, name: "WordPress", description: "Knowledgeable in WordPress development and customization." },
 
  
  { icon: <FaAws color="#FF9900" size={50} />, name: "AWS", description: "Deploy and manage cloud-based applications using reliable AWS services." },
  { icon: <FaLinux color="#FCC624" size={50} />, name: "Linux", description: "Knowledgeable in working confidently in Linux environments for development, deployment, and system management." },
];

const Skills = () => {
  return (
    <div id="Experience" className="p-6 sm:p-10 md:p-16 lg:p-24 rounded-lg max-w-7xl mx-auto ">
      <h1 className="text-2xl sm:text-3xl md:text-4xl text-white font-semibold  md:text-left">
        My Skills
      </h1>
       <span className="inline-block lg:w-3xl w-60 border-b-2 border-purple-600 mb-18 my-8"></span>

      {/* Skills Grid */}
      <div className="flex flex-wrap gap-2 p-4 space-y-6 justify-center md:justify-start">
  
       
          {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-3 mt-2 md:grid-cols-4  gap-12">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-gray-700 p-6 flex flex-col items-center text-center hover:scale-105 hover:shadow-xl transition duration-300"
          >
              <div
            key={index}
            className=" px-2 flex flex-col items-center w-50 hover:scale-105 transition duration-300"
          >
            {skill.icon}

          <h2 className="text-lg font-semibold text-white text-center m-1">
              {skill.name}
            </h2> 
            <p className="text-sm text-gray-400 text-center">
              {skill.description}
            </p>
          </div>
           
          </div>
        ))} 
      </div>
        </div>

      </div>
  );
}

export default Skills;
