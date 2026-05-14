import React from 'react';

const Meme = ({ meme }) => {
  return (
    <div>
      <img src={meme.url} />
    </div>
  );
};

export default Meme;
