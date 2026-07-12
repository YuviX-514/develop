'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { authClient } from '@/lib/auth-client';

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await authClient.signUp.email({
        email: form.email,
        password: form.password,
        name: form.name,
      });
      router.push('/overview');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Failed to create account');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    try {
      await authClient.signIn.social({
        provider: 'google',
        callbackURL: '/overview',
      });
    } catch (err) {
      setError('Failed to sign up with Google');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface rounded-2xl border border-border card-shadow p-8">
      <h2 className="text-2xl font-black text-text-primary mb-1">Create your account</h2>
      <p className="text-sm text-text-muted mb-6">Start your EcoSphere ESG journey today</p>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-100 border border-red-300 text-red-700 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleEmailSignup} className="flex flex-col gap-4">
        {[
          { id: 'signup-name',  label: 'Full Name',     type: 'text',     placeholder: 'Sarah K.',         key: 'name' },
          { id: 'signup-email', label: 'Work Email',    type: 'email',    placeholder: 'you@company.com',  key: 'email' },
          { id: 'signup-pw',    label: 'Password',      type: 'password', placeholder: '8+ characters',   key: 'password' },
        ].map(f => (
          <div key={f.id}>
            <label className="block text-xs font-mono uppercase tracking-widest text-text-muted mb-1.5" htmlFor={f.id}>{f.label}</label>
            <input
              id={f.id}
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.key as keyof typeof form]}
              onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
              className="w-full px-4 py-2.5 border border-border rounded-xl text-sm outline-none focus:border-env bg-bg placeholder:text-text-muted"
              required
            />
          </div>
        ))}
        <button
          id="signup-submit"
          type="submit"
          disabled={loading}
          className="mt-2 w-full py-3 rounded-full bg-action text-white font-semibold text-sm hover:bg-[#2a2a25] transition-colors disabled:opacity-60"
        >
          {loading ? 'Creating account…' : 'Create Account'}
        </button>
      </form>

      <div className="flex items-center gap-3 my-6">
        <div className="flex-1 h-px bg-border" />
        <span className="text-xs text-text-muted">or</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      <button
        onClick={handleGoogleSignup}
        disabled={loading}
        className="w-full py-3 rounded-full border border-border bg-bg text-text-primary font-semibold text-sm hover:bg-surface transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        {loading ? 'Signing up…' : 'Sign up with Google'}
      </button>

      <p className="text-center text-xs text-text-muted mt-5">
        Already have an account?{' '}
        <Link href="/login" className="text-env hover:underline font-medium">Sign in</Link>
      </p>
    </div>
  );
}
