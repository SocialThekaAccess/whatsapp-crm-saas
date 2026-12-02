import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Send, Search, MessageSquare, CheckCheck, Clock, User, RefreshCw, Circle, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import chatService from '../../services/chatService';
import { useSocket } from '../../context/SocketContext';
import { cn } from '../../utils/cn';

const StatusBadge = ({ status }) => {
  const colors = { open: 'bg-emerald-400', pending: 'bg-amber-400', resolved: 'bg-surface-300' };
  return <span className={`w-2 h-2 rounded-full inline-block ${colors[status] || 'bg-surface-300'}`} />;
};

const LiveChat = () => {
  const [conversations, setConversations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [convLoading, setConvLoading] = useState(true);
  const [msgLoading, setMsgLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('open');
  const [showChat, setShowChat] = useState(false); // mobile: show chat panel
  const messagesEndRef = useRef(null);
  const { socket } = useSocket();

  const fetchConversations = useCallback(async () => {
    setConvLoading(true);
    try {
      const res = await chatService.getConversations({ status: statusFilter || undefined });
      setConversations(res.conversations || []);
    } catch { toast.error('Failed to load conversations'); }
    finally { setConvLoading(false); }
  }, [statusFilter]);

  useEffect(() => { fetchConversations(); }, [fetchConversations]);

  useEffect(() => {
    if (!socket) return;
    socket.on('message:new', (data) => {
      const msg = data.message;
      if (selected && msg.conversation === selected._id) {
        setMessages(prev => [...prev, msg]);
      }
      setConversations(prev => prev.map(c =>
        c._id === msg.conversation ? { ...c, lastMessage: msg.body, lastMessageAt: msg.timestamp, unreadCount: selected?._id === c._id ? 0 : c.unreadCount + 1 } : c
      ));
    });
    return () => socket.off('message:new');
  }, [socket, selected]);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const selectConversation = async (conv) => {
    setSelected(conv);
    setShowChat(true); // mobile: switch to chat view
    setMsgLoading(true);
    if (socket) socket.emit('join:conversation', { conversationId: conv._id });
    try {
      const res = await chatService.getMessages(conv._id);
      setMessages(res.messages || []);
      setConversations(prev => prev.map(c => c._id === conv._id ? { ...c, unreadCount: 0 } : c));
    } catch { toast.error('Failed to load messages'); }
    finally { setMsgLoading(false); }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() || !selected || sending) return;
    setSending(true);
    try {
      const res = await chatService.sendMessage(selected._id, { body: text });
      setMessages(prev => [...prev, res.message]);
      setConversations(prev => prev.map(c => c._id === selected._id ? { ...c, lastMessage: text, lastMessageAt: new Date() } : c));
      setText('');
    } catch (err) { toast.error(err?.message || 'Failed to send message'); }
    finally { setSending(false); }
  };

  const handleUpdateStatus = async (status) => {
    if (!selected) return;
    await chatService.updateStatus(selected._id, status);
    setSelected(prev => ({ ...prev, status }));
    setConversations(prev => prev.map(c => c._id === selected._id ? { ...c, status } : c));
    toast.success(`Marked as ${status}`);
  };

  const filtered = conversations.filter(c =>
    c.contact?.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.contact?.phone?.includes(search)
  );

  const formatTime = (d) => d ? new Date(d).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';

  return (
    <div className="flex h-[calc(100vh-9rem)] bg-white rounded-xl border border-surface-200 overflow-hidden shadow-card">

      {/* Sidebar — hidden on mobile when chat is open */}
      <div className={cn('flex flex-col border-r border-surface-200', showChat ? 'hidden md:flex md:w-[280px] lg:w-[300px]' : 'w-full md:w-[280px] lg:w-[300px]')}>
        {/* Search */}
        <div className="p-3 border-b border-surface-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-surface-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search conversations…"
              className="input-field pl-9 py-1.5 text-xs" />
          </div>
          <div className="flex gap-1 mt-2">
            {['open', 'pending', 'resolved'].map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                className={cn('px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-all',
                  statusFilter === s ? 'bg-brand-100 text-brand-700' : 'text-surface-500 hover:bg-surface-100')}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto">
          {convLoading ? (
            <div className="p-3 space-y-2">{[...Array(5)].map((_, i) => <div key={i} className="skeleton h-14 rounded-lg" />)}</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-surface-400 text-sm">No conversations</div>
          ) : filtered.map(conv => (
            <button key={conv._id} onClick={() => selectConversation(conv)}
              className={cn('w-full flex items-start gap-3 px-3 py-3 hover:bg-surface-50 transition-colors border-b border-surface-50 text-left',
                selected?._id === conv._id && 'bg-brand-50 border-brand-100')}>
              <div className="relative shrink-0">
                <div className="w-9 h-9 rounded-full bg-gradient-brand flex items-center justify-center text-white text-xs font-semibold">
                  {conv.contact?.name?.[0]?.toUpperCase() || '?'}
                </div>
                <StatusBadge status={conv.status} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-surface-800 truncate">{conv.contact?.name || conv.contact?.phone}</p>
                  <span className="text-2xs text-surface-400 shrink-0 ml-1">{formatTime(conv.lastMessageAt)}</span>
                </div>
                <p className="text-xs text-surface-400 truncate">{conv.lastMessage || 'No messages'}</p>
              </div>
              {conv.unreadCount > 0 && (
                <span className="shrink-0 w-5 h-5 rounded-full bg-brand-600 text-white text-2xs flex items-center justify-center font-semibold">
                  {conv.unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="p-2 border-t border-surface-100">
          <button onClick={fetchConversations} className="btn-ghost w-full text-xs gap-2 py-1.5">
            <RefreshCw className="w-3 h-3" /> Refresh
          </button>
        </div>
      </div>

      {/* Chat Area — full width on mobile when open */}
      <div className={cn('flex-1 flex flex-col min-w-0', !showChat && 'hidden md:flex')}>
        {!selected ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-surface-300">
            <MessageSquare className="w-12 h-12" />
            <p className="text-sm">Select a conversation to start chatting</p>
          </div>
        ) : (
          <>
            {/* Chat header */}
            <div className="h-14 px-4 border-b border-surface-200 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                {/* Mobile back button */}
                <button onClick={() => setShowChat(false)} className="md:hidden btn-ghost btn-icon -ml-1 mr-1">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center text-white text-xs font-semibold">
                  {selected.contact?.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div>
                  <p className="font-medium text-surface-900 text-sm">{selected.contact?.name || selected.contact?.phone}</p>
                  <p className="text-2xs text-surface-400">{selected.contact?.phone}</p>
                </div>
              </div>
              <div className="flex gap-1">
                {['open', 'pending', 'resolved'].map(s => (
                  <button key={s} onClick={() => handleUpdateStatus(s)}
                    className={cn('px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-all',
                      selected.status === s ? 'bg-brand-100 text-brand-700' : 'text-surface-500 hover:bg-surface-100')}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {msgLoading ? (
                <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className={`skeleton h-10 w-48 rounded-xl ${i % 2 ? 'ml-auto' : ''}`} />)}</div>
              ) : messages.map((msg, i) => (
                <div key={msg._id || i} className={cn('flex', msg.direction === 'outgoing' ? 'justify-end' : 'justify-start')}>
                  <div className={cn('max-w-[70%] px-3 py-2 rounded-xl text-sm shadow-sm',
                    msg.direction === 'outgoing'
                      ? 'bg-brand-600 text-white rounded-br-sm'
                      : 'bg-surface-100 text-surface-800 rounded-bl-sm')}>
                    <p>{msg.body}</p>
                    <div className={cn('flex items-center gap-1 mt-0.5', msg.direction === 'outgoing' ? 'justify-end' : 'justify-start')}>
                      <span className={cn('text-2xs', msg.direction === 'outgoing' ? 'text-white/60' : 'text-surface-400')}>
                        {formatTime(msg.timestamp)}
                      </span>
                      {msg.direction === 'outgoing' && (
                        msg.status === 'read' ? <CheckCheck className="w-3 h-3 text-blue-300" />
                          : msg.status === 'delivered' ? <CheckCheck className="w-3 h-3 text-white/60" />
                            : <Clock className="w-3 h-3 text-white/40" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="px-4 py-3 border-t border-surface-200 flex gap-2">
              <input value={text} onChange={e => setText(e.target.value)} placeholder="Type a message…"
                className="input-field flex-1" disabled={sending} />
              <button type="submit" disabled={!text.trim() || sending}
                className="w-10 h-10 rounded-lg bg-brand-600 text-white flex items-center justify-center hover:bg-brand-700 disabled:opacity-50 transition-colors shrink-0">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default LiveChat;
