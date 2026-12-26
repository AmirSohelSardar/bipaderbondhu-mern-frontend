'use client';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { send } from '../lib/client';

const config = { apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY, authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN, projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID, appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID };

export default function Google() {
  const go = async () => {
    try {
      const app = getApps()[0] || initializeApp(config);
      const { user } = await signInWithPopup(getAuth(app), new GoogleAuthProvider());
      const d = await send('/auth/google', 'POST', { idToken: await user.getIdToken() });
      localStorage.setItem('bb_user', JSON.stringify(d)); localStorage.setItem('bb_via', 'google'); location.href = new URLSearchParams(location.search).get('next') === '/membership' ? '/membership' : '/';
    } catch (e) { alert(e.message); }
  };
  return <><button type="button" onClick={go} className="btn mt-4 w-full border border-leaf bg-white">Continue with Google</button>
    <p className="mt-3 rounded-xl bg-sky-50 p-3 text-center text-sm text-sky-900">No password is needed with Google. You can set one later in your Profile and then use either way. “Forgot password” works only after a password is set.</p></>;
}
