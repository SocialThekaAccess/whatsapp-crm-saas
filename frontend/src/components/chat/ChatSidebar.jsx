import React, { useState } from 'react';

const ChatSidebar = ({ conversations = [], onSelect, selectedId }) => {
  const [search, setSearch] = useState('');

  const filtered = conversations.filter((c) =>
    c.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-72 bg-white border-r flex flex-col h-full">
      <div className="p-3 border-b">
        <input
          type="text"
          placeholder="Search conversations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-200 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
      <ul className="flex-1 overflow-y-auto divide-y divide-gray-100">
        {filtered.map((conv) => (
          <li
            key={conv._id}
            onClick={() => onSelect(conv)}
            className={`flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${selectedId === conv._id ? 'bg-green-50' : ''}`}
          >
            <div className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white font-bold shrink-0">
              {conv.name?.[0] || '?'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-gray-800 truncate">{conv.name}</p>
              <p className="text-xs text-gray-400 truncate">{conv.lastMessage}</p>
            </div>
            {conv.unread > 0 && (
              <span className="bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {conv.unread}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ChatSidebar;
