'use client';
import DataTable from '../../../components/DataTable';
export default function Leads() {
  return <DataTable title="Lead Management" path="/contact/leads" columns={[['Date', r => new Date(r.createdAt).toLocaleString('en-IN')], ['Form', r => r.type], ['Name', r => r.name], ['Email', r => r.email], ['Details', r => r.message]]}
    actions={(r, act) => <button onClick={() => confirm('Delete this lead?') && act('/contact/leads/' + r._id, 'DELETE')} className="rounded-full bg-red-600 px-4 py-1.5 font-bold text-white">Delete</button>} />;
}
