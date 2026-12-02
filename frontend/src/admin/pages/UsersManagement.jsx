import React, { useEffect, useState } from 'react';
import { Search, UserCheck, UserX } from 'lucide-react';
import toast from 'react-hot-toast';
import adminService from '../../services/adminService';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    adminService.getUsers(search ? { search } : {}).then(d => { setUsers(d.users || []); setTotal(d.total || 0); }).catch(() => toast.error('Failed')).finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, [search]);

  const handleToggle = async (id) => {
    try { await adminService.toggleUserStatus(id); toast.success('Status updated'); fetchUsers(); }
    catch { toast.error('Failed'); }
  };

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg md:text-xl font-semibold text-surface-900">Users</h1>
          <p className="text-xs md:text-sm text-surface-500">{total} total users</p>
        </div>
      </div>
      <Input placeholder="Search users…" value={search} onChange={e => setSearch(e.target.value)} leftIcon={<Search className="w-4 h-4" />} className="max-w-xs" />

      {/* Mobile cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {loading ? [...Array(4)].map((_, i) => <div key={i} className="card skeleton h-16" />) :
          users.map(u => (
            <div key={u._id} className="card card-padding flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-brand flex items-center justify-center text-white text-sm font-semibold shrink-0">
                {u.name?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-surface-800 text-sm truncate">{u.name}</p>
                <p className="text-xs text-surface-400 truncate">{u.email}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`badge ${u.isActive ? 'badge-green' : 'badge-red'}`}>{u.isActive ? 'Active' : 'Suspended'}</span>
                <button onClick={() => handleToggle(u._id)} className="btn-ghost btn-icon p-1.5">
                  {u.isActive ? <UserX className="w-4 h-4 text-red-400" /> : <UserCheck className="w-4 h-4 text-emerald-500" />}
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* Desktop table */}
      <div className="card overflow-hidden hidden md:block">
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th><th></th></tr></thead>
            <tbody>
              {loading ? [...Array(5)].map((_, i) => <tr key={i}>{[...Array(6)].map((_, j) => <td key={j}><div className="skeleton h-4 rounded" /></td>)}</tr>) :
                users.length === 0 ? <tr><td colSpan={6} className="text-center py-12 text-surface-400">No users found</td></tr> :
                users.map(u => (
                  <tr key={u._id}>
                    <td className="font-medium text-surface-800">{u.name}</td>
                    <td className="text-surface-500">{u.email}</td>
                    <td><span className={`badge ${u.role === 'admin' ? 'badge-brand' : 'badge-gray'} capitalize`}>{u.role}</span></td>
                    <td><span className={`badge ${u.isActive ? 'badge-green' : 'badge-red'}`}>{u.isActive ? 'Active' : 'Suspended'}</span></td>
                    <td className="text-surface-400 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button onClick={() => handleToggle(u._id)} className={`btn btn-sm ${u.isActive ? 'btn-danger' : 'btn-secondary'}`}>
                        {u.isActive ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsersManagement;
