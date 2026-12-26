'use client';
import { useEffect, useState } from 'react';
import { send, me, read } from '../../lib/client';

export default function Profile() {
  const [user, setUser] = useState(null), [msg, setMsg] = useState(''), [show, setShow] = useState(false), [hint, setHint] = useState(''), [has, setHas] = useState(true);
  const check = async e => { const v = e.target.value; if (v === user.username) return setHint(''); try { setHint((await send('/user/available/' + encodeURIComponent(v))).message); } catch { setHint(''); } };
  useEffect(() => { send('/password/status').then(d => setHas(d.hasPassword)).catch(() => {}); const u = me(); if (u) setUser(u); else location.href = '/sign-in'; }, []);
  const save = async e => {
    e.preventDefault(); const f = new FormData(e.target), body = {};
    try {
      const name = f.get('username'), pass = f.get('password'), file = f.get('file');
      if (name !== user.username) body.username = name;
      if (pass) body.password = pass;
      if (file.size) body.file = await read(file);
      if (!Object.keys(body).length) return setMsg('Nothing to change.');
      setMsg('Saving…');
      const d = await send('/user/update/' + user._id, 'PUT', body);
      localStorage.setItem('bb_user', JSON.stringify(d)); setUser(d); if (body.password) setHas(true); setMsg('Profile updated.');
    } catch (err) { setMsg(err.message); }
  };
  if (!user) return null;
  const input = 'w-full rounded-xl border border-leaf/30 p-3';
  return (
    <main className="rise mx-auto max-w-md px-6 py-14">
      <form onSubmit={save} className="space-y-4 rounded-3xl bg-white p-8 text-center shadow-xl">
        <img src={user.profilePicture} alt={user.username} className="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-sun" />
        <p>{user.email}</p>
        <input name="file" type="file" accept="image/png,image/jpeg,image/webp" />
        <input name="username" defaultValue={user.username} onBlur={check} className={input} />
        <p role="status" className="text-sm text-leaf">{hint}</p>
        <input name="password" type={show ? 'text' : 'password'} placeholder={has ? 'Change password (optional)' : 'Set a password (optional)'} className={input} />
        <p className="rounded-xl bg-sky-50 p-3 text-left text-sm text-sky-900">{has ? 'You can change your password here at any time. Google sign-in with the same email also works.' : 'You signed in with Google and have no password yet. Set one here to also sign in with email and password.'}</p>
        <button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'} password</button>
        <button className="btn w-full bg-leaf text-white">Save changes</button>
        <p role="status">{msg}</p>
      </form>
    </main>
  );
}
