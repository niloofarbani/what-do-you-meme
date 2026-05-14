import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getNextRound, submitCaption } from '../../redux/gameSlice';
import Meme from './Meme';
import Captions from './Captions';
import GameActions from './GameActions';

const Game = () => {
  const dispatch = useDispatch();
  const game = useSelector((state) => state.game.game);
  const round = useSelector((state) => state.game.round);
  const roundStatus = useSelector((state) => state.game.roundStatus);
  const roundResult = useSelector((state) => state.game.roundResult);
  const timesUp = useSelector((state) => state.game.timesUp);
  const initialized = useRef(false) // to handle restrict mode twice componenets mounting

  const [counter, setCounter] = useState(30);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true; // to handle restrict mode twice componenets mounting
      dispatch(getNextRound(game.gameId));
    }
  }, [dispatch, game.gameId]);

  useEffect(() => {
    let timer;
    if (roundStatus === 'started') {
      setCounter(30);
      timer = setInterval(() => {
        setCounter((prevCounter) => {
          if (prevCounter > 0) {
            return prevCounter - 1;
          } else {
            clearInterval(timer);
            return 0;
          }
        });
      }, 1000);
    } else if (roundStatus === 'finished' || roundStatus !== 'started') {
      clearInterval(timer);
      setCounter(30);
    }

    return () => clearInterval(timer);
  }, [roundStatus]);

  const handleCaptionSelect = async (captionId) => {
      await dispatch(submitCaption({ gameId: game.gameId, roundId: round.roundId, captionId }));
  };

  if (!round) {
    return <p>Loading ...</p>;
  }

  return (
    <div>
      <Meme meme={round.meme} />
      <Captions captions={round.captions} onSelect={handleCaptionSelect} isFinished={roundStatus==='finished'}/>
      {roundStatus === 'started' && (
        <div>
          <p>Time Remaining: {counter} seconds</p>
        </div>
      )}
      {roundStatus === 'finished' && (
        <div>
          {timesUp ? (
            <p>TIMES UP! You have only 30 seconds to answer! You Earned 0 Point.</p>
          ) : (
            roundResult.isCorrect ? (
              <p>Correct! You Earned 5 Point.</p>
            ) : (
              <p>Incorrect! You Earned 0 Point.</p>
            )
          )}
          <div>
            <p>Best captions: </p>
            {roundResult.bestMatchCaptions.map((caption, index) => (
              <p key={index}>{caption.text}</p>
            ))}
          </div>
        </div>
      )}
      <GameActions />
    </div>
  );
};

export default Game;
