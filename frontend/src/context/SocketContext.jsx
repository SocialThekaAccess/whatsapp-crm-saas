import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { user } = useAuth();
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      socketRef.current = io(
        import.meta.env.VITE_API_URL || 'http://localhost:5000',
        {
          auth: { token },
          transports: ['websocket', 'polling'], // polling as fallback
          reconnection: true,
          reconnectionAttempts: 3,
          timeout: 5000,
        }
      );

      socketRef.current.on('connect', () => setConnected(true));
      socketRef.current.on('disconnect', () => setConnected(false));
      socketRef.current.on('connect_error', () => {
        // Backend not running — fail silently, app still works
        setConnected(false);
      });
    } catch (err) {
      console.warn('[Socket] Failed to connect:', err.message);
    }

    return () => {
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, [user]);

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, connected }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);

export default SocketContext;
