import React from "react";

import disney from "../../src/assets/Images/disney.png";
import marvel from "../../src/assets/Images/marvel.png";
import nationalG from "../../src/assets/Images/nationalG.png";
import pixar from "../../src/assets/Images/pixar.png";
import starwar from "../../src/assets/Images/starwar.png";

import disneyV from "../assets/Videos/disney.mp4";
import marvelV from "../assets/Videos/marvel.mp4";
import nationalGV from "../assets/Videos/national-geographic.mp4";
import pixarV from "../assets/Videos/pixar.mp4";
import starWarsV from "../assets/Videos/star-wars.mp4";

const list = [
  { id: 1, pic: disney, vid: disneyV },
  { id: 2, pic: marvel, vid: marvelV },
  { id: 3, pic: nationalG, vid: nationalGV },
  { id: 4, pic: pixar, vid: pixarV },
  { id: 5, pic: starwar, vid: starWarsV },
];

const ProductionHouse = () => {
  return (
    <div
      className="flex gap-2 md:gap-5  padding margin"
      style={{ margin: "2rem 0", padding: "0 16px" }}
    >
      {list.map((item, index) => (
        <div
          key={index}
          className="border-[2px] relative border-gray-600 rounded-lg hover:scale-110 transition-all duration-100 cursor-pointer shadow-2xl shadow-gray-800"
        >
          <img src={item.pic} className="w-full z-[1]" />
          <video
            src={item.vid}
            autoPlay
            playsInline
            loop
            muted
            className="absolute top-0 rounded-md z-0 opacity-0 hover:opacity-50"
          />
        </div>
      ))}
    </div>
  );
};

export default ProductionHouse;
