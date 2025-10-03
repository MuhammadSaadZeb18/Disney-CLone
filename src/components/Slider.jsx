import React, { useEffect, useState, useRef } from "react";
import { HiArrowNarrowLeft, HiArrowNarrowRight } from "react-icons/hi";
import { getTrendingVideos } from "../services/globalApi";

const imge_base_url = "https://image.tmdb.org/t/p/original";

const Slider = () => {
  const [moviesList, setMoviesList] = useState([]);
  const [loading, setLoading] = useState(true); // 🔹 loading state
  const [error, setError] = useState(false); // 🔹 error state
  const elementRef = useRef();
  const screenWidth = window.innerWidth;

  useEffect(() => {
    getTrendingmovies();
  }, []);

  const getTrendingmovies = () => {
    getTrendingVideos
      .then((res) => {
        setMoviesList(res.data.results);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch movies:", err);
        setError(true);
        setLoading(false);
      });
  };

  const slideLeft = (element) => {
    element.scrollLeft -= screenWidth - 32;
  };
  const slideRight = (element) => {
    element.scrollLeft += screenWidth - 32;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-center text-red-500 mt-10">
        Failed to load movies. Please try again later.
      </p>
    );
  }

  return (
    <div className="relative margin">
      <HiArrowNarrowLeft
        onClick={() => slideLeft(elementRef.current)}
        className="hidden md:block text-white text-[30px] absolute left-0 top-1/2 -translate-y-1/2 cursor-pointer"
      />
      <HiArrowNarrowRight
        onClick={() => slideRight(elementRef.current)}
        className="hidden md:block text-white text-[30px] absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer"
      />

      <div
        ref={elementRef}
        className="flex overflow-x-auto no-scrollbar w-full gap-8 scroll-smooth padding"
      >
        {moviesList.map((item, index) => (
          <img
            key={item.id || index}
            src={imge_base_url + item.backdrop_path}
            className="min-w-full md:h-[310px] object-cover object-left-top rounded-2xl hover:border-[4px] border-gray-400 transition-all duration-100 ease-in"
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
