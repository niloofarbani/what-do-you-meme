import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Logout from './Auth/Logout';

const Header = () => {
  const user = useSelector((state) => state.auth.user);

  return (
    <header>
      <nav>
        <Link to="/">Home</Link>
        {user ? (
          <>
            <Link to="/game">Game</Link>
            <Link to="/profile">Profile</Link>
            <Logout />
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </nav>
    </header>
  );
};

export default Header;
