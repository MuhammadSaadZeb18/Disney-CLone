import React from "react";

const imge_base_url = "https://image.tmdb.org/t/p/original";
const HrMovieList = ({ movie }) => {
  return (
    <>
      <img
        src={imge_base_url + movie.backdrop_path}
        className="w-[110px] md:w-[200px] rounded-lg hover:border-[3px] border-gray-400 hover:scale-110 transition-all duration-100 ease-in margin cursor-pointer "
      />
    </>
  );
};

export default HrMovieList;
