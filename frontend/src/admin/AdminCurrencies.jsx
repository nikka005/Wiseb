import React, { useEffect, useState } from 'react';
import { createCurrency, deleteCurrency, fetchCurrencies, updateCurrency } from '../lib/api';
import { Plus, Save, Trash2, Loader2 } from 'lucide-react';

const Input = (props) => (
  <input
    {...props}
    className={`bg-[#0f1116] border border-[#2a2f3c] rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#7c83ff] transition-colors w-full ${props.className || ''}`}
  />
);

export default function AdminCurrencies() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState({ code: '', amount: '', order: 0 });
  const [err, setErr] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const d = await fetchCurrencies();
      setList(d);
    } catch (e) { setErr(e?.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const change = (id, field, value) => {
    setList((l) => l.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  };

  const save = async (c) => {
    setSaving(c.id);
    setErr(null);
    try {
      await updateCurrency(c.id, {
        code: c.code.toUpperCase(),
        amount: parseFloat(c.amount),
        order: parseInt(c.order, 10) || 0,
      });
      await load();
    } catch (e) { setErr(e?.response?.data?.detail || e?.message); }
    finally { setSaving(null); }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this currency?')) return;
    await deleteCurrency(id);
    await load();
  };

  const create = async () => {
    if (!draft.code || draft.amount === '') return;
    setCreating(true);
    setErr(null);
    try {
      await createCurrency({
        code: draft.code.toUpperCase(),
        amount: parseFloat(draft.amount),
        order: parseInt(draft.order, 10) || 0,
      });
      setDraft({ code: '', amount: '', order: 0 });
      await load();
    } catch (e) { setErr(e?.response?.data?.detail || e?.message); }
    finally { setCreating(false); }
  };

  return (
    <div className="max-w-4xl">
      <div className="mb-5 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold">Currencies</h1>
        <p className="text-sm text-[#9aa0aa] mt-1">Manage currency balances shown on the Main account card.</p>
      </div>

      <div className="bg-[#161922] border border-[#262a36] rounded-2xl p-4 sm:p-6 mb-6">
        <h2 className="text-sm font-semibold mb-3">Add new currency</h2>
        <div className="grid grid-cols-2 sm:grid-cols-[120px_1fr_120px_auto] gap-2 sm:gap-3">
          <Input placeholder="Code (USD)" value={draft.code} onChange={(e) => setDraft({ ...draft, code: e.target.value.toUpperCase() })} />
          <Input className="col-span-2 sm:col-span-1" type="number" step="0.01" placeholder="Amount" value={draft.amount} onChange={(e) => setDraft({ ...draft, amount: e.target.value })} />
          <Input type="number" placeholder="Order" value={draft.order} onChange={(e) => setDraft({ ...draft, order: e.target.value })} />
          <button
            onClick={create}
            disabled={creating || !draft.code || draft.amount === ''}
            className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 bg-[#7c83ff] hover:bg-[#6770e8] text-white font-semibold rounded-lg px-4 py-2 disabled:opacity-60 transition-colors whitespace-nowrap"
          >
            {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Add
          </button>
        </div>
      </div>

      {err && <p className="text-sm text-[#ef4444] mb-4">{err}</p>}

      {/* Desktop table */}
      <div className="hidden md:block bg-[#161922] border border-[#262a36] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-[120px_1fr_120px_180px] px-5 py-3 text-xs uppercase tracking-wider text-[#6b7280] border-b border-[#262a36]">
          <span>Code</span>
          <span>Amount</span>
          <span>Order</span>
          <span className="text-right">Actions</span>
        </div>
        {loading && <div className="p-5 text-[#9aa0aa]">Loading…</div>}
        {!loading && list.length === 0 && (
          <div className="p-5 text-[#9aa0aa]">No currencies yet</div>
        )}
        {list.map((c) => (
          <div key={c.id} className="grid grid-cols-[120px_1fr_120px_180px] gap-3 px-5 py-3 items-center border-b border-[#262a36] last:border-b-0">
            <Input value={c.code} onChange={(e) => change(c.id, 'code', e.target.value.toUpperCase())} />
            <Input type="number" step="0.01" value={c.amount} onChange={(e) => change(c.id, 'amount', e.target.value)} />
            <Input type="number" value={c.order} onChange={(e) => change(c.id, 'order', e.target.value)} />
            <div className="flex items-center gap-2 justify-end">
              <button
                onClick={() => save(c)}
                disabled={saving === c.id}
                className="inline-flex items-center gap-1.5 bg-[#7c83ff] hover:bg-[#6770e8] text-white text-sm font-semibold rounded-lg px-3 py-1.5 disabled:opacity-60 transition-colors"
              >
                {saving === c.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Save
              </button>
              <button
                onClick={() => remove(c.id)}
                className="inline-flex items-center gap-1.5 bg-[#2a2f3c] hover:bg-[#3a3f4c] text-[#ef4444] text-sm font-semibold rounded-lg px-3 py-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {loading && <div className="bg-[#161922] border border-[#262a36] rounded-2xl p-5 text-[#9aa0aa]">Loading…</div>}
        {!loading && list.length === 0 && (
          <div className="bg-[#161922] border border-[#262a36] rounded-2xl p-5 text-[#9aa0aa]">No currencies yet</div>
        )}
        {list.map((c) => (
          <div key={c.id} className="bg-[#161922] border border-[#262a36] rounded-2xl p-4 space-y-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-1">Code</p>
              <Input value={c.code} onChange={(e) => change(c.id, 'code', e.target.value.toUpperCase())} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-1">Amount</p>
                <Input type="number" step="0.01" value={c.amount} onChange={(e) => change(c.id, 'amount', e.target.value)} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-1">Order</p>
                <Input type="number" value={c.order} onChange={(e) => change(c.id, 'order', e.target.value)} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => save(c)}
                disabled={saving === c.id}
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#7c83ff] hover:bg-[#6770e8] text-white text-sm font-semibold rounded-lg px-3 py-2 disabled:opacity-60 transition-colors"
              >
                {saving === c.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-3.5 h-3.5" />} Save
              </button>
              <button
                onClick={() => remove(c.id)}
                className="inline-flex items-center justify-center gap-1.5 bg-[#2a2f3c] hover:bg-[#3a3f4c] text-[#ef4444] text-sm font-semibold rounded-lg px-3 py-2 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
