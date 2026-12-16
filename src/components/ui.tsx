import { useEffect, useId, useRef, type ReactNode } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router';

/** Back arrow and a blue title, like every inner screen of the app. */
export function ScreenHeader({
  title,
  back = true,
  right,
}: {
  title: string;
  back?: boolean | string;
  right?: ReactNode;
}) {
  const navigate = useNavigate();
  return (
    <header className="flex items-center gap-1 px-3 pt-6 pb-3">
      {back ? (
        <button
          type="button"
          onClick={() => (typeof back === 'string' ? navigate(back) : navigate(-1))}
          aria-label="Back"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-title"
        >
          <ChevronLeft size={24} />
        </button>
      ) : (
        <span className="w-2" />
      )}
      <h1 className="min-w-0 flex-1 truncate font-display text-2xl font-black text-title">{title}</h1>
      {right}
    </header>
  );
}

/** Page body padding used by every screen. */
export function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`flex flex-col gap-4 px-4 pb-8 ${className}`}>{children}</div>;
}

/** Two or three choices in a pill, like "Reserve Slot / My bookings". */
export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="card flex gap-1 !rounded-full p-1">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(o.value)}
            className={`flex-1 rounded-full py-2 text-xs font-semibold transition-colors ${
              on ? 'bg-brand text-white shadow-sm' : 'text-brand-ink'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="px-1 text-[11px] font-semibold tracking-wide text-muted uppercase">{children}</p>;
}

export function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="text-[13px] font-semibold text-ink">
          {label}
        </label>
        {hint ? <p className="text-[11px] text-muted">{hint}</p> : null}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? 'bg-brand' : 'bg-faint/60'}`}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? 'left-6' : 'left-1'}`}
        />
      </button>
    </div>
  );
}

export function PrimaryButton({
  children,
  onClick,
  disabled,
  type = 'button',
  className = '',
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgb(217_53_86/0.3)] disabled:bg-faint disabled:shadow-none ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  className = '',
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-center gap-1.5 rounded-full border border-brand bg-white py-3 text-sm font-semibold text-brand-ink ${className}`}
    >
      {children}
    </button>
  );
}

export function StatusChip({ tone, children }: { tone: 'green' | 'red' | 'grey' | 'blue' | 'amber'; children: ReactNode }) {
  const look = {
    green: 'bg-[#e1f4e9] text-[#14713f]',
    red: 'bg-brand-soft text-brand-ink',
    grey: 'bg-cream text-muted',
    blue: 'bg-slate-soft text-slate',
    amber: 'bg-[#fff1d6] text-[#8a5a00]',
  }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${look}`}>{children}</span>;
}

export function EmptyState({ emoji, title, text }: { emoji: string; title: string; text: string }) {
  return (
    <div className="card flex flex-col items-center px-6 py-8 text-center">
      <span aria-hidden="true" className="text-4xl">
        {emoji}
      </span>
      <p className="mt-2 font-display text-lg font-extrabold">{title}</p>
      <p className="mt-1 text-xs text-muted">{text}</p>
    </div>
  );
}

/** A centred dialog that traps nothing fancy but moves focus in and closes on Escape. */
export function Dialog({
  title,
  children,
  onClose,
  actions,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  actions: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('button, input, textarea')?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="absolute inset-0 z-40 flex items-end justify-center bg-ink/40 p-4 sm:items-center" onClick={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        className="pop w-full max-w-[360px] rounded-[24px] bg-white p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id={id} className="font-display text-xl font-black text-title">
          {title}
        </h2>
        <div className="mt-2 text-[13px] text-ink">{children}</div>
        <div className="mt-5 grid grid-cols-2 gap-3">{actions}</div>
      </div>
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full resize-none rounded-2xl border border-line bg-white px-4 py-3 text-[13px] text-ink placeholder:text-faint focus:border-brand focus:outline-none"
      />
    </label>
  );
}
