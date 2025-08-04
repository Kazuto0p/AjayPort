import React from 'react'

const Nav = () => {
  return (
    <div className="w-full bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      {/* Left side: Home */}
      <span className="font-semibold text-lg">Home</span>

      {/* Right side: About, Project, Contact */}
      <div className="flex space-x-6">
        <span>About</span>
        <span>Project</span>
        <span>Contact</span>
      </div>
    </div>
  )
}

export default Nav
