import { useEffect, useState } from "react";
import axios from "axios";
import NewsCard from "../components/NewsCard";

const Home = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(
          `https://gnews.io/api/v4/top-headlines?lang=en&apikey=${import.meta.env.VITE_NEWS_API_KEY}`,
        );
        setNews(res.data.articles);
      } catch (err) {
        console.error(err);
        setError("❌ Failed to load news. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  // ✅ Loading UI
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        ⏳ Loading news...
      </div>
    );
  }

  // ✅ Error UI
  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500 text-xl">
        {error}
      </div>
    );
  }

  return (
    <div className="p-5 grid md:grid-cols-3 gap-5">
      {news.map((item, index) => (
        <NewsCard key={index} article={item} />
      ))}
    </div>
  );
};

export default Home;
