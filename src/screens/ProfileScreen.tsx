import { Cake, Copy, GraduationCap, Layers, MapPin, Phone, UserRound, Users, type LucideIcon } from 'lucide-react';

import { Page, ScreenHeader, SectionLabel } from '../components/ui';
import { member } from '../data/sample';
import { formatDate } from '../lib/dates';
import { useStore } from '../lib/store';

export function ProfileScreen() {
  const { notify } = useStore();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(member.referralCode);
      notify('Referral code copied');
    } catch {
      notify(`Your referral code is ${member.referralCode}`);
    }
  };
  return (
    <div>
      <ScreenHeader title="Profile" />
      <Page>
        <section className="card flex items-center gap-4 p-4" aria-label="Member">
          <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft font-display text-2xl font-black text-brand-ink">
            {member.firstName[0]}
          </span>
          <div>
            <p className="text-[15px] font-semibold text-ink">{member.fullName}</p>
            <p className="text-[11px] text-muted">Member code {member.memberCode}</p>
            <p className="text-[11px] text-muted">Active since {formatDate(member.activeSince)}</p>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={copy} className="card p-3.5 text-left" aria-label={`Referral code ${member.referralCode}. Copy`}>
            <p className="text-[10px] text-muted">Referral code</p>
            <p className="mt-0.5 flex items-center gap-1.5 font-display text-lg font-black text-slate">
              {member.referralCode} <Copy size={14} aria-hidden="true" />
            </p>
          </button>
          <div className="card p-3.5">
            <p className="text-[10px] text-muted">Points</p>
            <p className="mt-0.5 font-display text-lg font-black text-[#c97412]">{member.points}</p>
          </div>
        </div>

        <SectionLabel>Student</SectionLabel>
        <dl className="card divide-y divide-line">
          <Row icon={Cake} label="Date of birth" value={formatDate(member.dateOfBirth)} />
          <Row icon={Users} label="Gender" value={member.gender} />
          <Row icon={Layers} label="Batch" value={member.batch} />
          <Row icon={GraduationCap} label="Level" value={member.level} />
          <Row icon={UserRound} label="Trainer" value={member.trainer} />
        </dl>

        <SectionLabel>Contact</SectionLabel>
        <dl className="card divide-y divide-line">
          <Row icon={Phone} label="Phone and email" value={`${member.phone} / ${member.email}`} />
          <Row icon={MapPin} label="Address" value={member.address} />
        </dl>
      </Page>
    </div>
  );
}

function Row({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex gap-3 px-4 py-3">
      <Icon size={17} className="mt-0.5 shrink-0 text-slate" aria-hidden="true" />
      <div className="min-w-0">
        <dt className="text-[10px] text-muted">{label}</dt>
        <dd className="text-[13px] text-ink">{value}</dd>
      </div>
    </div>
  );
}
