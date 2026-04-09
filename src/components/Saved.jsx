import { useEffect, useState } from "react";
import NewsCard from "../components/NewsCard";

const Saved = () => {
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("savedNews")) || [];
    setSaved(data);
  }, []);

  const removeItem = (url) => {
    const updated = saved.filter((item) => item.url !== url);
    setSaved(updated);
    localStorage.setItem("savedNews", JSON.stringify(updated));
  };

  if (saved.length === 0) {
    return <h1 className="text-center mt-10">No saved news 😢</h1>;
  }

  return (
    <div className="p-5 grid md:grid-cols-3 gap-5">
      {saved.map((item, i) => (
        <div key={i}>
          <NewsCard article={item} />

          {/* ❌ Remove Button */}
          <button
            onClick={() => removeItem(item.url)}
            className="mt-2 w-full bg-red-500 text-white py-1 rounded"
          >
            Remove ❌
          </button>
        </div>
      ))}
    </div>
  );
};

export default Saved;