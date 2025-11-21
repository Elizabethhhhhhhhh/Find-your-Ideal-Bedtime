import { FaMoon } from "react-icons/fa";

const Header = ({ name }) => {
  return (
    <header className="py-6 px-20 bg-[#001f3f] drop-shadow-md shadow-blue-700">
      <div className="flex flex-col items-center">
        <div className="flex items-center space-x-4">
          <FaMoon className="text-yellow-300 text-6xl" />
          <h1 className="text-7xl font-bold text-white text-center">
            Find Your Ideal Bedtime
          </h1>
        </div>
        {name && (
          <h3 className="text-blue-150 font-semibold text-2xl text-center mt-2">
            {name}
          </h3>
        )}
      </div>
    </header>
  );
};

export default Header;
