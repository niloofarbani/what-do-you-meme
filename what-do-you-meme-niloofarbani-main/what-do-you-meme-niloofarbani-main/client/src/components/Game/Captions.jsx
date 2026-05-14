import React from 'react';

const Captions = ({ captions, onSelect, isFinished }) => {
  return (
    <div>
      {captions.map((caption, index) => (
        <button key={caption.id || index} onClick={() => onSelect(caption.id)} disabled={isFinished}>
          {caption.text}
        </button>
      ))}
    </div>
  );
};

export default Captions;
