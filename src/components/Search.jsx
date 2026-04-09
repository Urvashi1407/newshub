import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import NewsCard from "../components/NewsCard";

const Search = () => {
  const { query } = useParams();
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      const res = await axios.get(
        `https://gnews.io/api/v4/search?q=${query}&apikey=${import.meta.env.VITE_NEWS_API_KEY}`
      );
      setNews(res.data.articles);
    };

    fetchNews();
  }, [query]);

  return (
    <div className="p-5 grid md:grid-cols-3 gap-5">
      {news.map((item, i) => (
        <NewsCard key={i} article={item} />
      ))}
    </div>
  );
};

export default Search;