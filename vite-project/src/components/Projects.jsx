import { useState } from "react";
import { backendProjects, Sections } from "../Api/Api.jsx";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function Projects() {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (id) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <section className="min-h-screen pt-28 pb-20 bg-linear-to-br font-mono">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className=" mb-16">
          <h1 className="text-3xl md:text-5xl font-semibold text-white">
            My Web Development Journey 
            <span className="inline-block lg:w-3xl w-60 border-b-2  border-purple-600 "></span>
          </h1>
          <p className="text-gray-500 mt-4 text-lg">
            Explore my projects by expanding the sections below.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {Sections.map((section) => (
            <div
              key={section.id}
              className=" backdrop-blur-lg  border-white p-6 transition-all duration-300"
            >
              {/* Section Header */}
              <div
                onClick={() => toggleSection(section.id)}
                className="flex justify-between items-center cursor-pointer"
              >
                <div className="flex items-center gap-6">
                  <div className="text-4xl text-purple-600">
                    {section.icon}
                  </div>
                  <h2 className="text-2xl font-semibold text-white">
                    {section.title}
                  </h2>
                </div>

                <div className="text-xl text-white">
                  {expandedSection === section.id ? (
                    <FaChevronUp />
                  ) : (
                    <FaChevronDown />
                  )}
                </div>
              </div>

              {/* Expanded Content */}
              {expandedSection === section.id && (
                <div className="mt-8 grid md:grid-cols-3 gap-8">
                  {Object.values(section.project).map((proj, index) => (
                    <div
                      key={index}
                      className=" border-white border shadow-md hover:shadow-xl transition duration-300 overflow-hidden group"
                    >
                      {/* Project Image */}
                      <img
                        src={proj.image}
                        alt={proj.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
                      />

                      {/* Project Content */}
                      <div className="p-6 space-y-4">
                        <h3 className="text-xl font-bold text-white">
                          {proj.name}
                        </h3>

                        <p className="text-gray-300 text-sm leading-relaxed">
                          {proj.description}
                        </p>

                        <div className="flex gap-4 pt-2">
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-purple-600 text-white  text-sm font-medium hover:bg-white hover:text-purple-600 transition"
                          >
                            Live Demo
                          </a>

                          <a
                            href={proj.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 border border-purple-600 text-purple-600  text-sm font-medium hover:bg-purple-50 transition"
                          >
                            Source Code
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          
        </div>  
        <div className="space-y-8 mt-12">
         {
                backendProjects.map((section) => (
                  <div
                    key={section.id}
                    className=" backdrop-blur-lg  border-white p-6 transition-all duration-300"
                  >
                    {/* Section Header */}
                    <div  onClick={() => toggleSection(section.id)} className="flex justify-between items-center cursor-pointer">
                      <div className="flex items-center gap-6">
                        <div className="text-4xl text-purple-600">
                          {section.icon}
                        </div>
                        <h2 className="text-2xl font-semibold text-white">
                          {section.title}
                        </h2>
                      </div>
                      <div className="text-xl text-white">
                        {expandedSection === section.id ? (
                          <FaChevronUp />
                        ) : (
                          <FaChevronDown />
                        )}
                      </div>
                    </div>
                    {/* Expanded Content */}
                    {expandedSection === section.id && (
                      <div className="mt-8 grid md:grid-cols-3 gap-8">
                        {Object.values(section.project).map((proj, index) => (
                          <div
                            key={index}
                            className=" border-white border shadow-md hover:shadow-xl transition duration-300 overflow-hidden group"
                          >
                            {/* Project Image */}
                            <img
                              src={proj.image}
                              alt={proj.name}
                              className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
                            />
                            {/* Project Content */}
                            <div className="p-6 space-y-4">
                              <h3 className="text-xl font-bold text-white">
                                {proj.name}
                              </h3>
                              <p className="text-gray-300 text-sm leading-relaxed">
                                {proj.description}  
                              </p>
                              <div className="flex gap-4 pt-2">
                                <a
                                  href={proj.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-4 py-2 border border-purple-600 text-purple-600  text-sm font-medium hover:bg-purple-50 transition"
                                >
                                  Source Code
                                </a>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
            </div>

      </div>
    </section>
  );
}

export default Projects;