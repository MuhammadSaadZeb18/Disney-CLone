import React, { useState } from "react";
import logo from "../../src/assets/Images/logo.png";
import {
  HiHome,
  HiMagnifyingGlass,
  HiStar,
  HiPlayCircle,
  HiTv,
} from "react-icons/hi2";

const api =
  "https://api.themoviedb.org/3/movie/popular?api_key=e4a0fbf65dbdb9525fe68b44beb51a1d";

import { HiPlus, HiDotsVertical } from "react-icons/hi";
import user from "../../src/assets/Images/user1.png";
import HeaderItem from "./HeaderItem";
function Header(props) {
  const [isDropDownc, setIsDropDown] = useState(false);
  // const DropDownHandler = () => {
  //   setIsDropDown((prev) => (prev = !prev));
  // };
  const menu = [
    {
      name: "HOME",
      icon: HiHome,
    },
    {
      name: "SEARCH",
      icon: HiMagnifyingGlass,
    },
    {
      name: "WATCH LIST",
      icon: HiPlus,
    },
    {
      name: "ORIGINALS",
      icon: HiStar,
    },
    {
      name: "MOVIES",
      icon: HiPlayCircle,
    },
    {
      name: "SERIES",
      icon: HiTv,
    },
  ];
  return (
    <div className="flex items-center gap-8 justify-between padding margin-sp">
      <div className="flex gap-8 items-center">
        <img src={logo} className="w-[80px] md:w-[115px] object-cover " />
        <div className="hidden lg:flex gap-8">
          {menu.map((item, index) => (
            <HeaderItem key={index} name={item.name} Icon={item.icon} />
          ))}
        </div>
        <div className="flex lg:hidden  gap-5 ">
          {menu.map(
            (item, index) =>
              index < 3 && <HeaderItem key={index} name={""} Icon={item.icon} />
          )}
          <div
            onClick={() => setIsDropDown(!isDropDownc)}
            className="lg:hidden "
          >
            <HeaderItem name={""} Icon={HiDotsVertical} />
            {isDropDownc && (
              <div className="absolute dropDown bg-[#121212] z-50">
                {menu.map(
                  (item, index) =>
                    index > 2 && (
                      <HeaderItem
                        key={index}
                        name={item.name}
                        Icon={item.icon}
                      />
                    )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <img src={user} className="w-[40px] rounded-full" />
    </div>
  );
}

export default Header;
