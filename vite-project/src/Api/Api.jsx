import { IoLogoJavascript } from "react-icons/io";
import { FaReact } from "react-icons/fa";
import { FaHtml5 } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import  minoa  from "/minoa.png";
import  virtualr from "/vr.png";
import  worldAtlas  from "/wa.png";
import  Portfolio  from "/zp.png";
import  Netflix  from "/netflix.png";
import  Todo  from "/todo-app.png";
import  game  from "/game.png";
import  Calculator  from "/calculator.png";
import  Capture  from "/Capture.JPG";

export const Sections = [
    {
        "id" : 1,
        "title" : "HTML/CSS Projects",
        "icon" : <FaHtml5 />, 
        "project" : {
            "project1" : {
                "image": Netflix,
                "name" : "Netflix Clone",
                "description" : "My first ever project in the world of web development using HTML/CSS only. During this project, I learned the basics of HTML and CSS, including layout techniques, and styling. It was a great learning experience that laid the foundation for my web development journey.", 
                "link" : "https://clone-html-css.netlify.app/",
                "source code" : "https://github.com/zubia-d/Netflix-Clone.git"
            }
        }
    },
    {
        "id" : 2,
        "title" : "JavaScript Projects",
        "icon" : <IoLogoJavascript/>,
        "project" : {
            "project1" : {
                "image": Todo,
                "name" : "Todo App",
                "description" : "A simple to-do list application using vanilla JavaScript. This project helped me understand DOM manipulation, event handling and CRUD operations.",
                "link" : "https://to-do-list-app-project-js.netlify.app/",
                "source code" : "https://github.com/zubia-d/Todo-App.git"
            },
            "project2" : {
                "image": game,
                "name" : "Tik tak Toe Game",
                "description" : "A classic tic-tac-toe game built with JavaScript, HTML and CSS. This project enhanced my skills in game logic and Problem Solving with JavaScript.",
                "link" : "https://tik-tac-toe-game-js.netlify.app/",
                "source code" : "https://github.com/zubia-d/Tik-Tac-Toe-game.git"
            },
            "project3" : {
                "image": Calculator,
                "name" : "Calculator",
                "description" : "A Pink themed calculator built with JavaScript that performs basic arithmetic operations. This project helped me practice JavaScript functions, event listeners and DOM manipulation.",
                "link" : "https://pinky-calculator.netlify.app/",
                "source code" : "https://github.com/zubia-d/Calculator-App.git"
            }

        }
    },
    {
        "id" : 3,
        "title" : "React Projects",
        "icon" : <FaReact />,
        "project" : {
            "project1" : {
                "image": worldAtlas,
                "name" : "World Atlas",
                "description" : "World Atlas app built with React, and REST Countries API. This project allowed me to practice fetching data from APIs, managing state with React hooks and building a responsive user interface.",
                "link" : "https://zubia-d.github.io/World-Atlas---React-Project/",
                "source code" : "https://github.com/zubia-d/World-Atlas---React-Project.git"
            },
            "project2" : {
                "image": minoa,
                "name" : "Minoa Ecommerce Website",
                "description" : "A simple e-commerce store built with React, and TailwindCSS. This project helped me to understand the fundamentals of Ecommerce Concepts. I implemented features like product listing, shopping cart, Payment Methods, Order Placement and responsive design to create a seamless shopping experience.",
                "link" : "https://minoa-shop.netlify.app/",
                "source code" : "https://github.com/zubia-d/Minoa-shop---Ecommerce-website.git" 
            },
            "project3" : {
                "image": virtualr,
                "name" : "Virtual Reality Landing Page",
                "description" : "A visually appealing landing page for a virtual reality product built with React and Tailwind CSS. This project allowed me to practice creating engaging user interfaces, implementing responsive design and utilizing React components effectively.",
                "link" : "https://virtualr17.netlify.app/",
                "source code" : "https://github.com/zubia-d/VirtualR-landing-page.git"
            },
            "project4" : {
                "image": Portfolio,
                "name" : "Portfolio Website",
                "description" : "A personal portfolio website built with React and Tailwind CSS. This project helps me understand proffessional UI Concepts.",
                "link" : "https://zubia-dportfolio.netlify.app/",
                "source code" : "https://github.com/zubia-d/My-Portfolio.git"
            }

        }

    }, 
 ]
 

 export const backendProjects = [
    {
        "id" : 1,   
        "title" : "Express Projects",
        "icon" : <SiExpress />,
        "project" : {
            "project1" : {
                "image": Capture, 
                "name" : "Todo App",
                "description" : "A to-do list application using Express.js and MySQL. This project helped me understand server-side development, and database integration.",
                "link" : "https://example.com/notes-app",
            }
        }, 
    },
 ]
export default Sections;