import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, saveToken, clearToken } from '@/lib/api';

const AppContext = createContext(undefined);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [institutes, setInstitutes] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [events, setEvents] = useState([]);
  const [groups, setGroups] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [winners, setWinners] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper to map MongoDB _id to id
  const mapId = (doc) => ({ ...doc, id: doc._id || doc.id });
  const mapIds = (docs) => (Array.isArray(docs) ? docs.map(mapId) : []);

  // On mount: restore session from saved JWT, then load all data
  useEffect(() => {
    async function init() {
      try {
        // Restore logged-in user from saved token
        const token = localStorage.getItem('frolic_token');
        if (token) {
          try {
            const user = await api.getMe();
            setCurrentUser(mapId(user));
          } catch {
            clearToken(); // token expired or invalid
          }
        }

        // Load all data from MongoDB
        const [inst, dept, evts, grps, parts, wins] = await Promise.all([
          api.getInstitutes(),
          api.getDepartments(),
          api.getEvents(),
          api.getGroups(),
          api.getParticipants(),
          api.getWinners(),
        ]);
        setInstitutes(mapIds(inst));
        setDepartments(mapIds(dept));
        setEvents(mapIds(evts));
        setGroups(mapIds(grps));
        setParticipants(mapIds(parts));
        setWinners(mapIds(wins));
      } catch (err) {
        console.error('Failed to load data from MongoDB:', err.message);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const isAdmin = currentUser?.role === 'admin';

  // ─── Auth ─────────────────────────────────────────────────────────────────
  const register = async (name, email, phone, password) => {
    try {
      const res = await api.register({ name, email, phone, password });
      if (res.success) {
        saveToken(res.token);          // Save JWT
        setCurrentUser(res.user);
      }
      return { success: res.success, message: res.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const login = async (email, password) => {
    try {
      const res = await api.login({ email, password });
      if (res.success) {
        saveToken(res.token);          // Save JWT
        setCurrentUser(mapId(res.user));
        return true;
      }
      return false;
    } catch (err) {
      console.error('Login error:', err.message);
      return false;
    }
  };

  const logout = () => {
    clearToken();                      // Remove JWT
    setCurrentUser(null);
  };

  // ─── Institute CRUD ───────────────────────────────────────────────────────
  const addInstitute = async (data) => { try { const s = await api.createInstitute(data); setInstitutes(p => [...p, mapId(s)]); } catch(e) { console.error(e.message); } };
  const updateInstitute = async (id, data) => { try { const s = await api.updateInstitute(id, data); setInstitutes(p => p.map(i => i.id === id ? mapId(s) : i)); } catch(e) { console.error(e.message); } };
  const deleteInstitute = async (id) => { try { await api.deleteInstitute(id); setInstitutes(p => p.filter(i => i.id !== id)); } catch(e) { console.error(e.message); } };

  // ─── Department CRUD ──────────────────────────────────────────────────────
  const addDepartment = async (data) => { try { const s = await api.createDepartment(data); setDepartments(p => [...p, mapId(s)]); } catch(e) { console.error(e.message); } };
  const updateDepartment = async (id, data) => { try { const s = await api.updateDepartment(id, data); setDepartments(p => p.map(d => d.id === id ? mapId(s) : d)); } catch(e) { console.error(e.message); } };
  const deleteDepartment = async (id) => { try { await api.deleteDepartment(id); setDepartments(p => p.filter(d => d.id !== id)); } catch(e) { console.error(e.message); } };

  // ─── Event CRUD ───────────────────────────────────────────────────────────
  const addEvent = async (data) => { try { const s = await api.createEvent(data); setEvents(p => [...p, mapId(s)]); } catch(e) { console.error(e.message); } };
  const updateEvent = async (id, data) => { try { const s = await api.updateEvent(id, data); setEvents(p => p.map(e => e.id === id ? mapId(s) : e)); } catch(e) { console.error(e.message); } };
  const deleteEvent = async (id) => { try { await api.deleteEvent(id); setEvents(p => p.filter(e => e.id !== id)); } catch(e) { console.error(e.message); } };

  // ─── Group CRUD ───────────────────────────────────────────────────────────
  const addGroup = async (data) => { try { const s = await api.createGroup(data); setGroups(p => [...p, mapId(s)]); } catch(e) { console.error(e.message); } };
  const updateGroup = async (id, data) => { try { const s = await api.updateGroup(id, data); setGroups(p => p.map(g => g.id === id ? mapId(s) : g)); } catch(e) { console.error(e.message); } };
  const deleteGroup = async (id) => { try { await api.deleteGroup(id); setGroups(p => p.filter(g => g.id !== id)); } catch(e) { console.error(e.message); } };

  // ─── Participant CRUD ─────────────────────────────────────────────────────
  const addParticipant = async (data) => { try { const s = await api.createParticipant(data); setParticipants(p => [...p, mapId(s)]); } catch(e) { console.error(e.message); } };
  const updateParticipant = async (id, data) => { try { const s = await api.updateParticipant(id, data); setParticipants(p => p.map(x => x.id === id ? mapId(s) : x)); } catch(e) { console.error(e.message); } };
  const deleteParticipant = async (id) => { try { await api.deleteParticipant(id); setParticipants(p => p.filter(x => x.id !== id)); } catch(e) { console.error(e.message); } };

  // ─── Winner CRUD ──────────────────────────────────────────────────────────
  const addWinner = async (data) => { try { const s = await api.createWinner(data); setWinners(p => [...p, mapId(s)]); } catch(e) { console.error(e.message); } };
  const updateWinner = async (id, data) => { try { const s = await api.updateWinner(id, data); setWinners(p => p.map(w => w.id === id ? mapId(s) : w)); } catch(e) { console.error(e.message); } };
  const deleteWinner = async (id) => { try { await api.deleteWinner(id); setWinners(p => p.filter(w => w.id !== id)); } catch(e) { console.error(e.message); } };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-3">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto" />
          <p className="text-muted-foreground text-sm">Connecting to MongoDB...</p>
        </div>
      </div>
    );
  }

  return (
    <AppContext.Provider value={{
      currentUser, isAdmin, login, register, logout,
      institutes, addInstitute, updateInstitute, deleteInstitute,
      departments, addDepartment, updateDepartment, deleteDepartment,
      events, addEvent, updateEvent, deleteEvent,
      groups, addGroup, updateGroup, deleteGroup,
      participants, addParticipant, updateParticipant, deleteParticipant,
      winners, addWinner, updateWinner, deleteWinner,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error('useApp must be used within an AppProvider');
  return context;
}
