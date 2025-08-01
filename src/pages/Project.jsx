import React from 'react'

function Project() {

    const projects = [
        {
            SlNo: 1,
            Title: "Portfolio Website",
            Description:
                "A personal portfolio built with React and Tailwind CSS to showcase my projects, skills, and resume in a responsive and modern layout.",
        },
        {
            SlNo: 2,
            Title: "Movie Search App",
            Description:
                "A responsive movie search app that lets users browse films using real-time data from the OMDb API, with search and detail views.",
        },
        {
            SlNo: 3,
            Title: "Food Donation App",
            Description:
                "A platform that connects food donors with nearby NGOs and individuals in need, helping reduce food waste and fight hunger.",
        },
        {
            SlNo: 4,
            Title: "E-commerce Product Page",
            Description:
                "A responsive product page with dynamic filtering and cart functionality, designed to mimic a real-world online shopping experience.",
        },
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-pink-600 mb-10 text-center">My Projects</h2>
            <div className="grid gap-6 sm:grid-cols-2">
                {projects.map((project) => (
                    <div
                        key={project.SlNo}
                        className="bg-white p-6 rounded-2xl shadow-md border hover:shadow-lg transition-all"
                    >
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{project.Title}</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">{project.Description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}





export default Project