import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getNextRound, endRound, endGame } from '../../redux/gameSlice';
import GameSummary from './GameSummary';

const GameActions = () =>{
    const dispatch = useDispatch();
    const game = useSelector((state) => state.game.game);
    const gameType = useSelector((state) => state.game.gameType);
    const roundCount = useSelector((state) => state.game.roundCount);
    const roundStatus = useSelector((state) => state.game.roundStatus);
    
    const handleEndGame = () => {
        dispatch(endRound());
        dispatch(endGame());
    };

    const handleNextRound = () => {
        dispatch(getNextRound(game.gameId));
    }

    if(gameType === "anonymous"){
        const isFinished = roundStatus === "finished" && roundCount === 1;
        return(
            <button onClick={handleEndGame} disabled={!isFinished}>Restart Game</button>
        )
    }

    if(gameType === "registered"){
        const isRoundFinished = roundStatus === "finished";
        const isGameFinished = roundStatus === "finished" && roundCount === 3;
        return(
            <>
                {isGameFinished && <GameSummary game={game} />}
                <button onClick={handleNextRound} disabled={!isRoundFinished || isGameFinished}>Next Round</button>
                <button onClick={handleEndGame} disabled={!isGameFinished}>Restart Game</button>
            </>
        )
    }
}

export default GameActions;