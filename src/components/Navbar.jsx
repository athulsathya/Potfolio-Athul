import React from 'react'

function Navbar() {
    return (
        <div>
            <header className="bg-white shadow-md py-4 px-6 flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-gray-800"></h1>
                <nav>
                    <ul className="flex gap-6 text-gray-600 font-medium">
                        <li className="hover:text-blue-600 cursor-pointer">Home</li>
                        <li className="hover:text-red-600 cursor-pointer">About</li>
                        <li className="hover:text-pink-600 cursor-pointer">Projects</li>
                        <li className="hover:text-yellow-600 cursor-pointer">Skills</li>
                        <li className="hover:text-violet-600 cursor-pointer">Contact</li>
                    </ul>
                </nav>
            </header>
        </div>
    )
}

export default Navbar