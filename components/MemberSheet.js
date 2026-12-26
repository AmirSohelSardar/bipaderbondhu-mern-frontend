import { printAs } from './Sign';
export default function MemberSheet({ m }) {
  const rows = [['Membership ID', m.ngoId], ['Status', m.status], ['Full name', m.name], ['Date of birth', m.dob], ['Gender', m.gender], ['Mobile', m.phone], ['Email', m.email], ['Blood group', m.bloodGroup], ['Police station', m.policeStation], ['Address', m.address], ['Joining date', m.joiningDate], ['Reason for joining', m.reason]];
  return (
    <div className="certificate"><div className="mx-auto max-w-2xl bg-white p-8 text-left text-ink">
      <div className="flex items-center gap-4 border-b-4 border-leaf pb-3"><img src="/logo.png" alt="" className="h-16" /><div><b>NARAYAN PUR BIPADER BONDHU WELFARE SOCIETY</b><p className="text-xs">Reg. No: S0042589 of 2024–2025 · www.bipaderbondhu.in · +91 97337 25202</p></div></div>
      <div className="my-4 flex justify-between"><h2 className="text-xl font-bold">Membership Application Slip</h2>{m.photoUrl && <img src={m.photoUrl} alt="" className="h-28 w-24 rounded-lg object-cover" />}</div>
      <table className="w-full text-sm"><tbody>{rows.filter(r => r[1]).map(([k, v]) => <tr key={k} className="border-b border-line"><th className="w-40 py-2">{k}</th><td>{v}</td></tr>)}</tbody></table>
    </div><button onClick={() => printAs(`${m.name} - Membership Application Slip`)} className="btn noprint mt-4 bg-leaf text-white">Print or save as PDF</button></div>
  );
}
