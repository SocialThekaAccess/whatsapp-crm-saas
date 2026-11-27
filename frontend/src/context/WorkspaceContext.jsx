import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const WorkspaceContext = createContext(null);

export const WorkspaceProvider = ({ children }) => {
  const [workspace, setWorkspace] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { setLoading(false); return; }

    api.get('/workspaces/current')
      .then((res) => setWorkspace(res.data.workspace))
      .catch(() => setWorkspace(null))
      .finally(() => setLoading(false));
  }, []);

  const refreshWorkspace = async () => {
    try {
      const res = await api.get('/workspaces/current');
      setWorkspace(res.data.workspace);
    } catch {
      setWorkspace(null);
    }
  };

  return (
    <WorkspaceContext.Provider value={{ workspace, loading, refreshWorkspace, setWorkspace }}>
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => useContext(WorkspaceContext);

export default WorkspaceContext;
