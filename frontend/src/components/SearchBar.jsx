import { FaSearch } from "react-icons/fa";

const SearchBar = ({ placeholder = "Songs, albums or artists", onChange }) => {
  return (
    <div className="flex items-center bg-gray-800 rounded-full px-4 py-2">
      <FaSearch className="text-gray-400 mr-3 text-sm" />
      <input
        type="text"
        onChange={onChange}
        placeholder={placeholder}
        className="bg-transparent outline-none text-white placeholder-gray-400 w-full text-sm"
      />
    </div>
  );
};

export default SearchBar;
