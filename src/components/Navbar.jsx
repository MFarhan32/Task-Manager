const Navbar = () => {
  return (
    <div>
      <nav className="bg-gray-800 text-lg md:text-xl text-white flex justify-around w-auto h-11 items-center">
        <div className="name font-semibold">Task Manager</div>
        <div className="menu">
            <ul className="flex text-lg gap-2 md:gap-8">
                <a href="/"><li>Home</li></a>
                <a href="/"><li>Contact Us</li></a>
            </ul>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
