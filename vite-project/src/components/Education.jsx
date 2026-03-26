import { GraduationCap } from "lucide-react";

export default function Education() {
  const educationData = [
    {
      title: "BSc in Software Engineering",
      institute: "Sindh Maddaresst-ul-Islam University",
      description: "Currently pursuing a degree in Software Engineering with a 3+ GPA and expected graduation in 2028.",
    },
    {
      title: "MERN Stack Development",
      institute: "Jawan Pakistan",
      description:" Completed Course in MERN Stack Development, gaining practical skills in Web Development including skills HTML/CSS, Bootstrap, Javascript (ES6) and FireBase",
    }, 
    {
      title: "Cloud Computing",
      institute: "PITP - Ned Academy",
      description:
        "Completed practical training on Virtual Machines, Cloud Plateforms and Basic Cloud Infrastructure",
    },
    {
      title: "Intermediate",
      institute: "Nawabshah Board",
      description: "Completed Intermediate with a focus on Medical sciences.",
    },
   
  ];

  return (
    <section id="#Education" className="py-16 px-4">
      <h1 className="text-3xl font-bold text-center mb-12 text-white">
        Educational Background
      </h1>

      <div className="relative max-w-4xl mx-auto">

        {/* Vertical Line */}
        <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-1 bg-purple-500 h-full"></div>

        {educationData.map((item, index) => (
          <div
            key={index}
            className={`relative mb-12 flex flex-col md:flex-row items-start md:items-center ${
              index % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}
          >

            {/* Icon */}
            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 z-10 flex items-center justify-center w-10 h-10 bg-purple-500 text-white rounded-full shadow-lg">
              <GraduationCap size={20} />
            </div>

            {/* Content */}
            <div className="ml-16 md:ml-0 md:w-5/12 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-purple-600">
                {item.title}
              </h3>
              <h4 className="text-md font-medium text-gray-700 dark:text-gray-300">
                {item.institute}
              </h4>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {item.description}
              </p>
            </div>

            {/* Spacer for desktop */}
            <div className="hidden md:block md:w-5/12"></div>

          </div>
        ))}
      </div>
    </section>
  );
}