import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed w-full bg-gray-500 py-4 px-8">
      <ul className="flex space-x-14">
        <li><Link to="/" className="font-bold text-xl text-white hover:text-black hover:underline">Home</Link></li>
        <li><Link to="/list" className="font-bold text-xl text-white hover:text-black hover:underline">List</Link></li>
      </ul>
    </nav>
  );
}
