import { Link, useParams } from 'react-router';
import { CheckCircle2, Wallet } from 'lucide-react';

import logo from '../assets/tickle-right-logo.png';
import { EmptyState, Page, ScreenHeader, SectionLabel, StatusChip } from '../components/ui';
import { invoices, rupees } from '../data/sample';
import { formatDate } from '../lib/dates';

export function InvoicesScreen() {
  const total = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + i.amount, 0);
  return (
    <div>
      <ScreenHeader title="Invoices" />
      <Page>
        <section className="card flex items-center gap-3 p-4" aria-label="Total paid">
          <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1e0] text-[#c97412]">
            <Wallet size={20} />
          </span>
          <div>
            <p className="text-[11px] text-muted">Total paid</p>
            <p className="font-display text-2xl font-black text-ink">{rupees(total)}</p>
          </div>
        </section>
        {invoices.length === 0 ? (
          <EmptyState emoji="🧾" title="No invoices yet" text="Your invoices will show here after your first payment." />
        ) : (
          <ul className="space-y-3">
            {invoices.map((inv) => (
              <li key={inv.id}>
                <Link to={`/invoices/${inv.id}`} className="card flex items-start justify-between gap-3 p-4">
                  <div>
                    <p className="text-[13px] font-semibold text-ink">Invoice #{inv.number}</p>
                    <p className="text-[11px] text-muted">
                      {formatDate(inv.day)} · {inv.mode}
                    </p>
                    <p className="text-[11px] text-muted">
                      Sessions {inv.sessionsUsed}/{inv.sessionsTotal}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-display text-lg font-black text-ink">{rupees(inv.amount)}</p>
                    <StatusChip tone={inv.status === 'paid' ? 'green' : 'amber'}>{inv.status === 'paid' ? 'Paid' : 'Due'}</StatusChip>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Page>
    </div>
  );
}

export function InvoiceDetailScreen() {
  const { id } = useParams();
  const inv = invoices.find((i) => i.id === id);
  if (!inv) {
    return (
      <div>
        <ScreenHeader title="Invoice" />
        <Page>
          <EmptyState emoji="🔍" title="Invoice not found" text="It may have been removed. Go back to see all invoices." />
        </Page>
      </div>
    );
  }
  const rows = [
    ['Invoice number', inv.number],
    ['Payment date', formatDate(inv.day)],
    ['Payment mode', inv.mode],
    ['Sessions used', `${inv.sessionsUsed}/${inv.sessionsTotal}`],
  ];
  return (
    <div>
      <ScreenHeader title={`Invoice #${inv.number}`} />
      <Page>
        <section className="card flex flex-col items-center px-5 py-6 text-center">
          <img src={logo} alt="Tickle Right" className="h-20 w-auto" />
          <p className="mt-4 font-display text-4xl font-black text-ink">{rupees(inv.amount)}</p>
          <span className="mt-2">
            <StatusChip tone="green">
              <CheckCircle2 size={12} aria-hidden="true" /> Paid
            </StatusChip>
          </span>
        </section>
        <SectionLabel>Details</SectionLabel>
        <dl className="card divide-y divide-line">
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between px-4 py-3.5">
              <dt className="text-xs text-muted">{k}</dt>
              <dd className="text-xs font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </Page>
    </div>
  );
}
