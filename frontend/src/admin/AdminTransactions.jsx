import React, { useEffect, useState } from 'react';
import { createTransaction, deleteTransaction, fetchTransactions, updateTransaction } from '../lib/api';
import { Save, Trash2, Loader2, X, Pencil } from 'lucide-react';

const Input = (props) => (
  <input
    {...props}
    className={`bg-[#0f1116] border border-[#2a2f3c] rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#7c83ff] transition-colors w-full ${props.className || ''}`}
  />
);
const Select = (props) => (
  <select
    {...props}
    className={`bg-[#0f1116] border border-[#2a2f3c] rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[#7c83ff] transition-colors w-full ${props.className || ''}`}
  />
);

const groups = ['In progress', 'Today', 'Yesterday', 'This week', 'Earlier'];
const types = [
  { value: 'received', label: 'Received (down arrow)' },
  { value: 'sent', label: 'Sent (up arrow)' },
  { value: 'converted', label: 'Converted (refresh)' },
];
const signs = [
  { value: '', label: '(none)' },
  { value: '+', label: '+ (incoming)' },
  { value: '-', label: '- (outgoing)' },
];

const empty = {
  date: '', date_group: 'Today', type: 'received', party: '', detail: '',
  amount: '', currency: 'USD', sign: '+', sort_index: 0,
};

function TransactionForm({ value, onChange, onSubmit, onCancel, submitting, title, submitLabel }) {
  return (
    <div className="bg-[#161922] border border-[#262a36] rounded-2xl p-4 sm:p-6 mb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold">{title}</h2>
        {onCancel && (
          <button onClick={onCancel} className="text-[#9aa0aa] hover:text-white"><X className="w-4 h-4" /></button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-[#6b7280] mb-1">Date (display, e.g. "29 Apr 2026")</p>
          <Input value={value.date} onChange={(e) => onChange({ ...value, date: e.target.value })} placeholder="29 Apr 2026 or 'In progress'" />
        </div>
        <div>
          <p className="text-xs text-[#6b7280] mb-1">Date group</p>
          <Select value={value.date_group} onChange={(e) => onChange({ ...value, date_group: e.target.value })}>
            {groups.map((g) => <option key={g} value={g}>{g}</option>)}
          </Select>
        </div>
        <div>
          <p className="text-xs text-[#6b7280] mb-1">Type</p>
          <Select value={value.type} onChange={(e) => onChange({ ...value, type: e.target.value })}>
            {types.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </Select>
        </div>
        <div>
          <p className="text-xs text-[#6b7280] mb-1">Sign</p>
          <Select value={value.sign} onChange={(e) => onChange({ ...value, sign: e.target.value })}>
            {signs.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </Select>
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs text-[#6b7280] mb-1">Party (e.g. "U.S. BANK N.A.")</p>
          <Input value={value.party} onChange={(e) => onChange({ ...value, party: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs text-[#6b7280] mb-1">Detail (e.g. "Sent by you", "Receiving")</p>
          <Input value={value.detail} onChange={(e) => onChange({ ...value, detail: e.target.value })} />
        </div>
        <div>
          <p className="text-xs text-[#6b7280] mb-1">Amount</p>
          <Input type="number" step="0.01" value={value.amount} onChange={(e) => onChange({ ...value, amount: e.target.value })} />
        </div>
        <div>
          <p className="text-xs text-[#6b7280] mb-1">Currency (USD, EUR, GBP…)</p>
          <Input value={value.currency} onChange={(e) => onChange({ ...value, currency: e.target.value.toUpperCase() })} />
        </div>
        <div>
          <p className="text-xs text-[#6b7280] mb-1">Sort order (lower = top)</p>
          <Input type="number" value={value.sort_index} onChange={(e) => onChange({ ...value, sort_index: e.target.value })} />
        </div>
      </div>
      <div className="mt-4 flex flex-col sm:flex-row gap-2">
        <button
          onClick={onSubmit}
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-[#7c83ff] hover:bg-[#6770e8] text-white font-semibold rounded-lg px-4 py-2 disabled:opacity-60 transition-colors"
        >
          {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} {submitLabel}
        </button>
        {onCancel && (
          <button onClick={onCancel} className="px-4 py-2 rounded-lg text-sm text-[#9aa0aa] hover:bg-[#1a1d27] hover:text-white transition-colors">Cancel</button>
        )}
      </div>
    </div>
  );
}

export default function AdminTransactions() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState(empty);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState(null);
  const [editDraft, setEditDraft] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [err, setErr] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const d = await fetchTransactions();
      setList(d);
    } catch (e) { setErr(e?.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const submitNew = async () => {
    setCreating(true);
    setErr(null);
    try {
      await createTransaction({
        ...draft,
        amount: parseFloat(draft.amount),
        sort_index: parseInt(draft.sort_index, 10) || 0,
      });
      setDraft(empty);
      await load();
    } catch (e) { setErr(e?.response?.data?.detail || e?.message); }
    finally { setCreating(false); }
  };

  const startEdit = (t) => {
    setEditing(t.id);
    setEditDraft({ ...t });
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const cancelEdit = () => { setEditing(null); setEditDraft(null); };

  const saveEdit = async () => {
    setSavingEdit(true);
    setErr(null);
    try {
      await updateTransaction(editing, {
        ...editDraft,
        amount: parseFloat(editDraft.amount),
        sort_index: parseInt(editDraft.sort_index, 10) || 0,
      });
      cancelEdit();
      await load();
    } catch (e) { setErr(e?.response?.data?.detail || e?.message); }
    finally { setSavingEdit(false); }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    await deleteTransaction(id);
    await load();
  };

  return (
    <div className="max-w-5xl">
      <div className="mb-5 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold">Transactions</h1>
        <p className="text-sm text-[#9aa0aa] mt-1">Add, edit and remove transactions shown on the dashboard.</p>
      </div>

      {!editing && (
        <TransactionForm
          title="Add new transaction"
          value={draft}
          onChange={setDraft}
          onSubmit={submitNew}
          submitting={creating}
          submitLabel="Add transaction"
        />
      )}

      {editing && editDraft && (
        <TransactionForm
          title={`Edit transaction — ${editDraft.party}`}
          value={editDraft}
          onChange={setEditDraft}
          onSubmit={saveEdit}
          onCancel={cancelEdit}
          submitting={savingEdit}
          submitLabel="Save changes"
        />
      )}

      {err && <p className="text-sm text-[#ef4444] mb-4">{err}</p>}

      {/* Desktop table */}
      <div className="hidden md:block bg-[#161922] border border-[#262a36] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-[120px_1fr_140px_140px_140px] px-5 py-3 text-xs uppercase tracking-wider text-[#6b7280] border-b border-[#262a36]">
          <span>Date</span>
          <span>Party / Detail</span>
          <span>Type</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Actions</span>
        </div>
        {loading && <div className="p-5 text-[#9aa0aa]">Loading…</div>}
        {!loading && list.length === 0 && (
          <div className="p-5 text-[#9aa0aa]">No transactions</div>
        )}
        {list.map((t) => (
          <div key={t.id} className="grid grid-cols-[120px_1fr_140px_140px_140px] gap-3 px-5 py-3 items-center border-b border-[#262a36] last:border-b-0">
            <span className="text-sm text-[#9aa0aa]">{t.date}</span>
            <div>
              <p className="text-sm text-white font-medium">{t.party}</p>
              <p className="text-xs text-[#6b7280]">{t.detail} · {t.date_group}</p>
            </div>
            <span className="text-sm text-[#9aa0aa] capitalize">{t.type}</span>
            <span className="text-sm text-white text-right">{t.sign}{Number(t.amount).toFixed(2)} {t.currency}</span>
            <div className="flex items-center gap-2 justify-end">
              <button
                onClick={() => startEdit(t)}
                className="inline-flex items-center gap-1.5 bg-[#7c83ff] hover:bg-[#6770e8] text-white text-sm font-semibold rounded-lg px-3 py-1.5 transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => remove(t.id)}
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
          <div className="bg-[#161922] border border-[#262a36] rounded-2xl p-5 text-[#9aa0aa]">No transactions</div>
        )}
        {list.map((t) => (
          <div key={t.id} className="bg-[#161922] border border-[#262a36] rounded-2xl p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{t.party}</p>
                <p className="text-xs text-[#9aa0aa] truncate">{t.detail}</p>
                <p className="text-xs text-[#6b7280] mt-0.5">{t.date} · {t.date_group}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-semibold text-white">{t.sign}{Number(t.amount).toFixed(2)}</p>
                <p className="text-xs text-[#9aa0aa]">{t.currency}</p>
                <span className="inline-block mt-1 text-[10px] uppercase tracking-wider text-[#6b7280]">{t.type}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[#262a36]">
              <button
                onClick={() => startEdit(t)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#7c83ff] hover:bg-[#6770e8] text-white text-sm font-semibold rounded-lg px-3 py-2 transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                onClick={() => remove(t.id)}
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
