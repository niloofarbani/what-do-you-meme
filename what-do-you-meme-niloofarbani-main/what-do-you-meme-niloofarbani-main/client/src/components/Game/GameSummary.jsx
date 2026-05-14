import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getGameSummary } from '../../redux/gameSlice';


const GameSummary = ({ game }) => {
  const dispatch = useDispatch();
  const gameSummary = useSelector((state) => state.game.gameSummary);

  useEffect(() => {
      dispatch(getGameSummary(game.gameId));
  }, [dispatch])

  if (!gameSummary) {
    return null;
  }

  return (
    <div>
      <h2>Game Summary</h2>
      <p>Total Score: {gameSummary.totalScore}</p>
      {gameSummary.rounds.map((round, index) => (
        <div key={index}>
          <img src={round.memeUrl} alt={`Meme ${index}`} />
          <p>Score: {round.roundScore}</p>
          <p>Selected Caption: {round.selectedCaption}</p>
          
        </div>
      ))}
    </div>
  );
};

export default GameSummary;
