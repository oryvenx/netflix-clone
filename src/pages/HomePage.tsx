import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import axios from "axios";
import { movieApi } from "../constants/axios";
import { moviesApiRequests } from "../constants/requests";
import Row from "../components/Row";
import Banner from "../components/Banner";

const HomePage = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await movieApi.get(moviesApiRequests.fetchAllMovies);
        setMovies(response.data.movies);
        console.log(response);
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, []);

  return (
    <div
      className="page"
      style={{ backgroundColor: "#111", overflow: "hidden" }}
    >
      <NavBar />
      <Banner />

      {Object.entries(movies).map(([type, moviesInType], index) => (
        <Row
          key={type}
          title={type}
          movies={moviesInType}
          large={index === 0}
        />
      ))}
    </div>
  );
};

export default HomePage;
