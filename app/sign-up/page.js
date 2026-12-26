import Form from '../../components/Form';
import Google from '../../components/Google';
export const metadata = { title: 'Create account | Bipader Bondhu' };
export default function Page() {
  return <main className="rise mx-auto max-w-xl px-6 py-14"><h1 className="text-4xl font-extrabold">Create account</h1><Form url="/api/auth/signup" label="Sign up" done="Account created. You can now sign in." fields={[['username','text','Username'],['email','email','Email'],['password','password','Create a password']]} /><Google /><p className="mt-4 text-center">Already have an account? <a href="/sign-in" className="font-bold text-leaf underline">Sign in</a></p></main>;
}
