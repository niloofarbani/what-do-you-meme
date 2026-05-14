import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { startGame, startAnonymousGame, endGame, endRound } from '../redux/gameSlice';
import Game from '../components/Game/Game';

const GamePage = () => {
  const dispatch = useDispatch();
  const game = useSelector((state) => state.game.game);
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    return () => {
      dispatch(endRound());
      dispatch(endGame());
    };
  }, [dispatch]);


  return (
    <div>
      <h2>Game</h2>
      {!game ? (
        <>
          <button onClick={() => dispatch(startGame())} disabled={!user}>Start Game (Registered Users)</button>
          <button onClick={() => dispatch(startAnonymousGame())} disabled={!!user}>Start Game (Anonymous Users)</button>
          <div>No game has started yet!</div>
        </>
      ) : (
        <Game />
      )}
    </div>
  );
};

export default GamePage;
