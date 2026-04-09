import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import NewsCard from "../components/NewsCard";

const Category = () => {
  const { category } = useParams();

  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(
          `https://gnews.io/api/v4/top-headlines?lang=en&topic=${category}&apikey=${import.meta.env.VITE_NEWS_API_KEY}`
        );
        setNews(res.data.articles);
      } catch (err) {
        setError("❌ Failed to load category news");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        ⏳ Loading {category} news...
      </div>
    );
  }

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

export default Category;