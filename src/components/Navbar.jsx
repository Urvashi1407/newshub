import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";



const Navbar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (query.trim() !== "") {
      navigate(`/search/${query}`);
    }
  };

  return (
    <div className="bg-black text-white p-4 flex justify-between items-center">
      {/* Logo */}
      <h1 className="text-xl font-bold">
        <Link to="/">NewsHub</Link>
      </h1>

      {/* Search Bar */}
      <div className="flex gap-2 items-center">
        <input
          type="text"
          placeholder="Search news..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-4 py-2 rounded-md bg-white text-black outline-none"
        />

        <button
          onClick={handleSearch}
          className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-md text-white"
        >
          Search
        </button>
      </div>

      {/* Categories */}
      <div className="flex gap-4">
        <Link to="/technology">Tech</Link>
        <Link to="/sports">Sports</Link>
        <Link to="/business">Business</Link>
       

<Link to="/saved" className="hover:text-green-400">
  Saved ❤️
</Link>
      </div>
    </div>
  );
};

export default Navbar;
