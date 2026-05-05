import React, { useEffect, useState } from 'react';
import { fetchSettings, updateSettings } from '../lib/api';
import { Save, Loader2, CheckCircle2 } from 'lucide-react';

const Field = ({ label, children, hint }) => (
  <div>
    <label className="text-xs uppercase tracking-wider text-[#6b7280] font-medium">{label}</label>
    <div className="mt-1.5">{children}</div>
    {hint && <p className="text-xs text-[#6b7280] mt-1">{hint}</p>}
  </div>
);

const Input = (props) => (
  <input
    {...props}
    className={`w-full bg-[#0f1116] border border-[#2a2f3c] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-[#7c83ff] transition-colors ${props.className || ''}`}
  />
);

export default function AdminSettings() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    fetchSettings()
      .then((d) => setData(d))
      .catch((e) => setErr(e?.message))
      .finally(() => setLoading(false));
  }, []);

  const onChange = (k, v) => setData((d) => ({ ...d, [k]: v }));

  const save = async () => {
    setSaving(true);
    setErr(null);
    try {
      const payload = {
        company_name: data.company_name,
        initials: data.initials,
        total_balance: parseFloat(data.total_balance),
        total_currency: data.total_currency,
        total_currencies_count: parseInt(data.total_currencies_count, 10),
        earn_amount: parseFloat(data.earn_amount),
        earn_currency: data.earn_currency,
      };
      await updateSettings(payload);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      setErr(e?.response?.data?.detail || e?.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-[#9aa0aa]">Loading…</div>;
  if (!data) return <div className="text-[#ef4444]">Failed to load</div>;

  return (
    <div className="max-w-3xl">
      <div className="mb-5 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold">Account Settings</h1>
        <p className="text-sm text-[#9aa0aa] mt-1">Edit company info, balance, and the Earn pill.</p>
      </div>

      <div className="bg-[#161922] border border-[#262a36] rounded-2xl p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Company / Account name">
            <Input value={data.company_name || ''} onChange={(e) => onChange('company_name', e.target.value)} />
          </Field>
          <Field label="Avatar initials" hint="2 letters shown in the top-right circle">
            <Input maxLength={3} value={data.initials || ''} onChange={(e) => onChange('initials', e.target.value.toUpperCase())} />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          <Field label="Total balance">
            <Input type="number" step="0.01" value={data.total_balance ?? 0} onChange={(e) => onChange('total_balance', e.target.value)} />
          </Field>
          <Field label="Total balance currency">
            <Input value={data.total_currency || 'USD'} onChange={(e) => onChange('total_currency', e.target.value.toUpperCase())} />
          </Field>
          <Field label="Total currencies count" hint='Shown as "7 currencies"'>
            <Input type="number" value={data.total_currencies_count ?? 0} onChange={(e) => onChange('total_currencies_count', e.target.value)} />
          </Field>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Earn pill amount">
            <Input type="number" step="0.01" value={data.earn_amount ?? 0} onChange={(e) => onChange('earn_amount', e.target.value)} />
          </Field>
          <Field label="Earn pill currency">
            <Input value={data.earn_currency || 'GBP'} onChange={(e) => onChange('earn_currency', e.target.value.toUpperCase())} />
          </Field>
        </div>

        {err && <p className="text-sm text-[#ef4444]">{err}</p>}

        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-2 bg-[#7c83ff] hover:bg-[#6770e8] text-white font-semibold rounded-lg px-4 py-2.5 disabled:opacity-60 transition-colors"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save changes
          </button>
          {saved && (
            <span className="inline-flex items-center gap-2 text-sm text-[#22c55e]">
              <CheckCircle2 className="w-4 h-4" /> Saved
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
