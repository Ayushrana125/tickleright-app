import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff, Info, Lock } from 'lucide-react';

import { Page, PrimaryButton, ScreenHeader } from '../components/ui';
import { useStore } from '../lib/store';

export function ChangePasswordScreen() {
  const { notify, track } = useStore();
  const navigate = useNavigate();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [repeat, setRepeat] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!current) return setError('Enter your current password.');
    if (next.length < 4) return setError('Use at least 4 digits for the new password.');
    if (next !== repeat) return setError('The new passwords don’t match.');
    if (next === current) return setError('Choose a password that is different from the current one.');
    setError(null);
    track('password_changed');
    notify('Password saved. Use it next time you sign in.');
    navigate('/account');
  };

  return (
    <div>
      <ScreenHeader title="Change password" />
      <form onSubmit={submit} noValidate>
        <Page>
          <p className="flex gap-2 rounded-2xl bg-slate-soft px-4 py-3 text-xs text-ink">
            <Info size={16} className="mt-0.5 shrink-0 text-slate" aria-hidden="true" />
            Use at least 4 digits. You will use the new password the next time you sign in.
          </p>
          <PasswordField label="Current password" value={current} onChange={setCurrent} autoComplete="current-password" />
          <button
            type="button"
            onClick={() => notify('We’ll send a reset link to your registered number.')}
            className="-mt-2 self-end text-xs font-semibold text-slate"
          >
            Forgot current password?
          </button>
          <PasswordField label="New password" value={next} onChange={setNext} autoComplete="new-password" />
          <PasswordField label="Repeat new password" value={repeat} onChange={setRepeat} autoComplete="new-password" />
          {error ? (
            <p role="alert" className="rounded-2xl bg-brand-soft px-4 py-2.5 text-xs font-medium text-brand-ink">
              {error}
            </p>
          ) : null}
          <PrimaryButton type="submit" className="tracking-wide uppercase">
            Save password
          </PrimaryButton>
        </Page>
      </form>
    </div>
  );
}

function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <label className="flex items-center gap-3 rounded-full border border-line bg-white px-4 py-3 focus-within:border-brand">
      <Lock size={16} className="text-muted" aria-hidden="true" />
      <span className="sr-only">{label}</span>
      <input
        type={show ? 'text' : 'password'}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
        className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
      />
      <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? `Hide ${label}` : `Show ${label}`} className="text-muted">
        {show ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </label>
  );
}
