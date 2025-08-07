"use client";
import { useEffect, useState } from "react";
import NewsCard from "./components/NewsCard";

export default function Home() {
  const [news, setNews] = useState({
    title: "TestTitle",
    url: "/",
    summary: "Tetstestestestsummary",
  });
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const fetchNews = async () => {
    if (!topic) return;
    try {
      setLoading(true);
      const res = await fetch(
        `http://127.0.0.1:8000/generate-digest?topic=${topic}`
      );

      const data = await res.json();
      console.log(data);
      // const parsed = JSON.parse(data.news.raw);
      // setNews(parsed);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="py-20">
      <div className="w-[60%] m-auto">
        <label
          htmlFor="medium-input"
          className="block mb-2 text-sm font-medium text-gray-900 "
        >
          Topic
        </label>
        <input
          type="text"
          id="medium-input"
          className="block w-full  p-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          onChange={(e) => setTopic(e.target.value)}
        />
        <button
          type="button"
          className="text-white bg-blue-700 mt-5 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
          onClick={fetchNews}
        >
          Search News
        </button>
      </div>
      {loading ? (
        <div role="status" className="w-full m-auto flex justify-center mt-10">
          <div>
            <svg
              aria-hidden="true"
              className="inline w-10 h-10 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
              viewBox="0 0 100 101"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                fill="currentColor"
              />
              <path
                d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                fill="currentFill"
              />
            </svg>
            <span className="sr-only">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="w-full flex justify-evenly my-10">
          <NewsCard news={news} />
          <NewsCard news={news} />
          <NewsCard news={news} />
        </div>
      )}
    </div>
  );
}
