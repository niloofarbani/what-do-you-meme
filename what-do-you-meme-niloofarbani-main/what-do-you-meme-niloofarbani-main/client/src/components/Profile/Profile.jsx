import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getGameHistory } from '../../redux/gameSlice';

const Profile = () => {
  const dispatch = useDispatch();
  const history = useSelector((state) => state.game.history);
  const {games} = history || {};

  useEffect(() => {
    dispatch(getGameHistory());
  }, [dispatch]);

  let totalScore = 0;
  let gameHistory;
  if(games){
    totalScore = games.reduce((total, game) => total + game.gameScore, 0);
    gameHistory = games.map((game, index) => (
      <div key={index}>
        <h3>Game {index + 1}</h3>
        <p>Game Score: {game.gameScore}</p>
        {game.rounds.map((round, i) => (
          <div key={i}>
            <img src={round.memeUrl}/>
            <p>Score: {round.roundScore}</p>
          </div>
        ))}
      </div>
    ))
  }else{
    gameHistory = <p>No games exists in your history</p>
  }

  return (
    <div>
      <h2>Game History</h2>
      {gameHistory}
      <h3>Total Score: {totalScore}</h3>
    </div>
  );
};

export default Profile;
