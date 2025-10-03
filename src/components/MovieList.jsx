import React, { useEffect, useState, useRef } from "react";
import { getMoviseByGenreId } from "../services/globalApi";
import { HiArrowNarrowLeft, HiArrowNarrowRight } from "react-icons/hi";
// import { getTrendingVideos } from "../services/globalApi";
import MovieCard from "./MovieCard";
import HrMovieList from "./HrMovieList";
const MovieList = ({ genereId, index }) => {
  const [movieList, setMovieList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const elementRef = useRef(null);
  useEffect(() => {
    getMovieByGenreId();
  }, []);
  const getMovieByGenreId = () => {
    getMoviseByGenreId(genereId)
      .then((res) => {
        setMovieList(res.data.results);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch movies:", err);
        setError(true);
        setLoading(false);
      });
  };
  const slideLeft = (element) => {
    element.scrollLeft -= 500;
  };
  const slideRight = (element) => {
    element.scrollLeft += 500;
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
        className="hidden md:block text-white text-[30px] absolute left-0  top-0  -translate-y-1/2 cursor-pointer"
      />
      <HiArrowNarrowRight
        onClick={() => slideRight(elementRef.current)}
        className="hidden md:block text-white text-[30px] absolute right-0 top-0 -translate-y-1/2 cursor-pointer"
      />
      <div
        ref={elementRef}
        className="flex overflow-x-auto no-scrollbar gap-2 md:gap-8"
      >
        {movieList.map((item) => (
          <>
            {index % 3 == 0 ? (
              <HrMovieList key={index} movie={item} />
            ) : (
              <MovieCard key={index} movie={item} />
            )}
          </>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
