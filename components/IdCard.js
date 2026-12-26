import Sign, { printAs } from './Sign';
import { QRCodeSVG } from 'qrcode.react';
const rules = ['Carry this card during NGO activities.', 'This card is not transferable.', 'Report a lost card to the society at once.', 'Membership may be withdrawn for misuse.', 'Return the card if membership ends.'];
export default function IdCard({ record: m }) {
  return (
    <div className="certificate">
      <div className="cards">
        <div className="idcard">
          <div className="band"><img src="/logo.png" alt="" /><div><b>NARAYANPUR BIPADER BONDHU WELFARE SOCIETY</b><br />Reg. No. S0042589 of 2024-2025 · ESTD 2020</div></div>
          <div className="body"><img className="photo" src={m.photoUrl} alt={m.name} />
            <div className="info"><b className="name">{m.name}</b>
              <dl>{[['ID No', m.ngoId], ['Blood', m.bloodGroup], ['Mobile', m.phone], ['Email', m.email], ['Joined', m.joiningDate], ['Address', m.address]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v || '—'}</dd></div>)}</dl></div></div>
          <div className="foot"><span className="tag">MEMBER IDENTITY CARD</span><Sign file="president" name="Tariful Mia" role="President" /></div>
          <div className="web">www.bipaderbondhu.in</div>
        </div>
        <div className="idcard">
          <div className="band"><b>Rules and Regulations</b></div>
          <div className="body"><ol>{rules.map(r => <li key={r}>{r}</li>)}</ol>
            <div><QRCodeSVG value={`https://www.bipaderbondhu.in/verify?id=${m.ngoId}`} size={70} /><p>Scan to verify</p></div></div>
          <p className="quote">Donate blood, give life. A small gift can carry a family through a hard day.</p>
          <div className="foot"><span>+91 97337 25202</span><span>narayanpurbipaderbondhu@gmail.com</span></div>
          <div className="web">www.bipaderbondhu.in</div>
        </div>
      </div>
      <button onClick={() => printAs(`${m.name} - Identity Card`)} className="btn noprint mt-4 bg-leaf text-white">Print or save both sides (PDF)</button>
    </div>
  );
}
