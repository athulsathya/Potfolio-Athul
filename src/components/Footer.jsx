import React from 'react'
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-8 mt-12">
            <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center">

                { }
                <div className="text-center sm:text-left mb-4 sm:mb-0">
                    <h3 className="text-xl font-semibold">Athul Sathyaseelan</h3>
                    <p className="text-sm text-gray-400">Web Developer Portfolio</p>
                </div>

                { }
                <div className="flex gap-5 text-xl">
                    <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">
                        <FaGithub />
                    </a>
                    <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400">
                        <FaLinkedin />
                    </a>
                    <a href="mailto:youremail@example.com" className="hover:text-gray-400">
                        <FaEnvelope />
                    </a>
                </div>
            </div>

            { }
            <div className="mt-6 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} Athul Sathyaseelan. All rights reserved.
            </div>
        </footer>
    );
}
export default Footer