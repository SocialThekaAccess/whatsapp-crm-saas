import React from 'react';

const MessageBubble = ({ message }) => {
  const isOutgoing = message.direction === 'outgoing';

  return (
    <div className={`flex ${isOutgoing ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl text-sm shadow-sm ${
          isOutgoing
            ? 'bg-green-500 text-white rounded-br-sm'
            : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'
        }`}
      >
        <p>{message.body}</p>
        <p className={`text-xs mt-1 ${isOutgoing ? 'text-green-100' : 'text-gray-400'} text-right`}>
          {message.time}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
