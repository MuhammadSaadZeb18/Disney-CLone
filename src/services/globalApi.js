import axios from "axios";

const movieBaseUrl = "https://api.themoviedb.org/3";
const API_KEY = "e4a0fbf65dbdb9525fe68b44beb51a1d";
const movieByGenreBaseURL =
  "https://api.themoviedb.org/3/discover/movie?api_key=e4a0fbf65dbdb9525fe68b44beb51a1d";

//https://api.themoviedb.org/3/trending/all/day?api_key=2ec0d66f5bdf1dd12eefa0723f1479cf
export const getTrendingVideos = axios.get(
  movieBaseUrl + "/trending/all/day?api_key=" + API_KEY
);
export const getMoviseByGenreId = (id) =>
  axios.get(movieByGenreBaseURL + "&with_genres=" + id);
