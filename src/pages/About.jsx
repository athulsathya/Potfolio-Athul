import React from 'react'

function About() {
    return (
        <div>
            <section className="bg-white py-16 px-6" id="about">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-red-800 mb-4">About Me</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Hello! I'm <span className="font-semibold text-blue-600">Athul Sathyaseelan</span>, a passionate web developer with a strong foundation in front-end technologies like <span className="font-medium">HTML, CSS, JavaScript, and React</span>. With a creative mindset and a focus on clean, responsive design, I enjoy building intuitive digital experiences that are both functional and visually appealing.
                    </p>
                    <p className="text-lg text-gray-600 leading-relaxed mt-4">
                        I'm always eager to learn new technologies, improve my skills, and collaborate on meaningful projects. Whether it's developing a sleek user interface or debugging tricky logic, I bring enthusiasm and attention to detail to every line of code I write.
                    </p>
                </div>
            </section>
        </div>
    )
}

export default About