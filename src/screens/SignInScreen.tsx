import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';

import logo from '../assets/tickle-right-logo.png';
import { PrimaryButton } from '../components/ui';
import { useStore } from '../lib/store';

export function SignInScreen() {
  const { actions, track, notify } = useStore();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(mobile)) return setError('Enter your 10-digit mobile number.');
    if (password.length < 4) return setError('Your password has at least 4 digits.');
    setError(null);
    actions.signIn();
    track('app_signed_in');
  };

  return (
    <form onSubmit={submit} noValidate className="flex min-h-full flex-col px-6 pt-16 pb-10">
      <img src={logo} alt="Tickle Right" className="mx-auto h-32 w-auto" />

      <h1 className="mt-14 font-display text-2xl font-black text-ink">Sign in</h1>
      <p className="text-xs text-muted">Use your registered mobile number</p>

      <label className="mt-5 flex items-center gap-3 rounded-full border border-line bg-white px-4 py-3 focus-within:border-brand">
        {/* Drawn, because Windows shows the flag emoji as the letters "IN". */}
        <svg aria-hidden="true" viewBox="0 0 30 20" className="h-3.5 w-5 rounded-[3px] ring-1 ring-line">
          <rect width="30" height="20" fill="#fff" />
          <rect width="30" height="6.67" fill="#ff9933" />
          <rect y="13.33" width="30" height="6.67" fill="#138808" />
          <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.8" />
        </svg>
        <span className="text-sm font-semibold text-ink">+91</span>
        <span className="sr-only">Mobile number</span>
        <input
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={10}
          value={mobile}
          onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
          placeholder="Mobile number"
          className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
        />
      </label>

      <label className="mt-3 flex items-center gap-3 rounded-full border border-line bg-white px-4 py-3 focus-within:border-brand">
        <Lock size={16} className="text-muted" aria-hidden="true" />
        <span className="sr-only">Password</span>
        <input
          type={show ? 'text' : 'password'}
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? 'Hide password' : 'Show password'}
          className="text-muted"
        >
          {show ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </label>

      <button
        type="button"
        onClick={() => notify('We’ll send a reset link to your registered number.')}
        className="mt-3 self-end text-xs font-semibold text-slate"
      >
        Forgot password?
      </button>

      {error ? (
        <p role="alert" className="mt-3 rounded-2xl bg-brand-soft px-4 py-2.5 text-xs font-medium text-brand-ink">
          {error}
        </p>
      ) : null}

      <PrimaryButton type="submit" className="mt-6 tracking-wide uppercase">
        Sign in
      </PrimaryButton>
      <p className="mt-auto pt-8 text-center text-[11px] text-muted">
        Prototype: any 10-digit number and a 4-digit password will do.
      </p>
    </form>
  );
}
