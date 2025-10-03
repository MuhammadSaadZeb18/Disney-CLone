import React from "react";
import genere from "../constant/GernalList";
import MovieList from "./MovieList";
const GenreMovieList = () => {
  return (
    <div className="padding">
      {genere.map((item, index) => (
        <div className="margin">
          <h2 className="text-white font-bold text-[20px] margin">
            {" "}
            {item.name}
          </h2>
          <MovieList genereId={item.id} index={index} />
        </div>
      ))}
    </div>
  );
};

export default GenreMovieList;
