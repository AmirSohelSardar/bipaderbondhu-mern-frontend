'use client';
import DataTable from '../../../components/DataTable';
const labels = { google: 'Google sign-in', website: 'Website signup', password: 'Password created or changed on website', email: 'Signs in with email and password' };
const via = u => u.providers?.length ? u.providers.map(p => labels[p]).join('\n') : 'Earlier account';
export default function Users() {
  return <DataTable title="All User Data" path="/members-admin" columns={[
    ['User', u => <span className="flex items-center gap-2"><img src={u.profilePicture} alt="" className="h-9 w-9 rounded-full object-cover" /><b>{u.username}</b></span>],
    ['Name', u => u.name || u.username], ['Email', u => u.email], ['Registered by', via], ['Joined', u => new Date(u.createdAt).toLocaleDateString('en-IN')], ['Status', u => u.blocked ? `Blocked: ${u.blockReason}` : u.isAdmin ? 'Admin' : 'Active']]}
    actions={(u, act) => !u.isAdmin && <button onClick={() => { if (u.blocked) return act('/members-admin/' + u._id, 'PUT', { blocked: false }); const reason = prompt('Reason for blocking this user'); if (reason) act('/members-admin/' + u._id, 'PUT', { blocked: true, reason }); }} className={'rounded-full px-4 py-1.5 font-bold text-white ' + (u.blocked ? 'bg-emerald-600' : 'bg-red-600')}>{u.blocked ? 'Unblock' : 'Block'}</button>} />;
}
