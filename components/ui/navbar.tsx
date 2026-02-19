import { Logo } from "./Logo";

const Navbar = () => {
  return (
    <nav className="navbar flex justify-between items-center p-4 bg-purple-800 text-black w-full">
      <div className="flex justify-center items-center gap-10">
        <Logo />
        <ul className="navbar-menu flex justify-center items-center space-x-4">
          <li>
            <a href="/home">Home</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
        </ul>
      </div>
      <div>logos de redes sociales</div>
    </nav>
  );
};

export { Navbar };
