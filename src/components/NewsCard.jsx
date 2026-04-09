import { useState, useEffect } from "react";

const NewsCard = ({ article }) => {
  const [trust, setTrust] = useState(0);

  const key = article.url; // unique id for each news

  // Load trust count
  useEffect(() => {
    const savedTrust = JSON.parse(localStorage.getItem("trustCount")) || {};
    setTrust(savedTrust[key] || 0);
  }, [key]);

  // Handle trust click
  const handleTrust = () => {
    const savedTrust = JSON.parse(localStorage.getItem("trustCount")) || {};

    savedTrust[key] = (savedTrust[key] || 0) + 1;

    localStorage.setItem("trustCount", JSON.stringify(savedTrust));
    setTrust(savedTrust[key]);
  };

  // Handle save (no duplicate)
  const handleSave = () => {
    let saved = JSON.parse(localStorage.getItem("savedNews")) || [];

    const alreadySaved = saved.some((item) => item.url === article.url);

    if (!alreadySaved) {
      saved.push(article);
      localStorage.setItem("savedNews", JSON.stringify(saved));
      alert("Saved!");
    } else {
      alert("Already saved 😄");
    }
  };

  return (
    <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-all duration-300">
      <img
        src={article.image || "https://via.placeholder.com/300"}
        className="h-48 w-full object-cover"
      />

      <div className="p-4 text-white">
        <h2 className="font-bold text-lg line-clamp-2">{article.title}</h2>

        <p className="text-sm opacity-80 mt-2 line-clamp-3">
          {article.description}
        </p>

        {/* Buttons */}
        <div className="flex justify-between items-center mt-4">
          {/* Read More */}
          <a
            href={article.url}
            target="_blank"
            className="text-blue-400 hover:underline"
          >
            Read →
          </a>

          {/* Save */}
          <button
            onClick={handleSave}
            className="bg-green-500 px-3 py-1 rounded"
          >
            Save
          </button>
        </div>

        {/* Trust Button */}
        <button
          onClick={handleTrust}
          className="mt-3 w-full bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded"
        >
          👍 Trust ({trust})
        </button>
      </div>
    </div>
  );
};

export default NewsCard;
