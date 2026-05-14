import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <h1>Welcome to Meme Game</h1>
      <Link to="/game">Play Now</Link>
    </div>
  );
};

export default Home;
