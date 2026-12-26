'use client';
import { useState } from 'react';
import { send } from '../../lib/client';
export default function Forgot() {
  const [step, setStep] = useState(1), [email, setEmail] = useState(''), [otp, setOtp] = useState(''), [pass, setPass] = useState(''), [again, setAgain] = useState(''), [show, setShow] = useState(false), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault(); setMsg('');
    if (step === 3 && pass !== again) return setMsg('The two passwords do not match.');
    setBusy(true);
    try {
      if (step === 1) await send('/password/forgot', 'POST', { email });
      else await send('/password/reset', 'POST', { email, otp, ...(step === 3 && { password: pass }) });
      if (step === 3) localStorage.removeItem('bb_user');
      setStep(step + 1);
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  };
  const box = 'w-full rounded-xl border border-leaf/30 p-3';
  return (
    <main className="rise mx-auto max-w-md px-6 py-16"><form onSubmit={submit} className="space-y-4 rounded-3xl bg-white p-8 shadow-xl">
      <h1 className="text-3xl font-extrabold text-ink">Forgot password</h1>
      {step === 1 && <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Your account email" className={box} />}
      {step === 2 && <><p>Enter the 6-digit code sent to {email}.</p><input inputMode="numeric" pattern="\d{6}" maxLength={6} required value={otp} onChange={e => setOtp(e.target.value)} placeholder="Code" className={box + ' text-center text-2xl tracking-widest'} /></>}
      {step === 3 && <>{[['New password', pass, setPass], ['Confirm password', again, setAgain]].map(([t, v, set]) => <input key={t} type={show ? 'text' : 'password'} required minLength={8} value={v} onChange={e => set(e.target.value)} placeholder={t} className={box} />)}<button type="button" onClick={() => setShow(!show)} className="text-leaf">{show ? 'Hide' : 'Show'} password</button></>}
      {step < 4 ? <button disabled={busy} className="btn w-full bg-leaf text-white">{busy ? 'Please wait…' : ['Send code', 'Verify code', 'Change password'][step - 1]}</button> : <p>Your password has been changed.</p>}
      <p role="alert" className="text-red-600">{msg}</p>
      <a href="/sign-in" className="block text-center font-bold text-leaf underline">Back to sign in</a>
    </form></main>
  );
}
