// Header.jsx
import { FaMoon } from "react-icons/fa";

const Header = ({ name }) => {
  return (
    <header className="py-6 px-6 md:px-20 bg-gradient-to-r from-blue-900 to-cyan-700 backdrop-blur-md drop-shadow-xl sticky top-0 z-50 w-full">
      <div className="flex flex-col items-center">
        <h1 className="m-3 text-5xl md:text-7xl font-bold text-white text-center flex items-center gap-4 animate-pulse">
          <FaMoon className="text-yellow-300 animate-bounce" />
          Sleep Calculator
        </h1>
        {name && (
          <h3 className="text-blue-200 font-semibold text-xl md:text-2xl text-center mt-2 animate-fade-in">
            {name}
          </h3>
        )}
      </div>
    </header>
  );
};

export default Header;
