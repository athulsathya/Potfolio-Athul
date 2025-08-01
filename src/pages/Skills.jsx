import React from 'react'
import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaBootstrap, FaGithub } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

function Skills() {

    const skills = [
        { name: "React JS", icon: <FaReact className="text-blue-500" /> },
        { name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
        { name: "TailwindCSS", icon: <SiTailwindcss className="text-cyan-500" /> },
        { name: "HTML5", icon: <FaHtml5 className="text-orange-600" /> },
        { name: "CSS3", icon: <FaCss3Alt className="text-blue-600" /> },
        { name: "Bootstrap", icon: <FaBootstrap className="text-purple-600" /> },
        { name: "GitHub", icon: <FaGithub className="text-gray-800" /> },
    ];

    return (
        <section className="py-12 px-4 bg-white">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold text-yellow-600 mb-10 text-center">My Skills</h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-3 p-4 bg-gray-100 rounded-xl shadow hover:shadow-md transition"
                        >
                            <div className="text-2xl">{skill.icon}</div>
                            <span className="text-gray-700 font-medium">{skill.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills