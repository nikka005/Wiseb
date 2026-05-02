import React, { useEffect, useState } from 'react';
import { fetchSettings, updateSettings } from '../lib/api';
import { Save, Loader2, CheckCircle2 } from 'lucide-react';

export default function AdminBanner() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    fetchSettings().then(setData).catch((e) => setErr(e?.message)).finally(() => setLoading(false));
  }, []);

  const save = async () => {
    setSaving(true);
    setErr(null);
    try {
      await updateSettings({
        banner_text: data.banner_text,
        banner_link_text: data.banner_link_text,
        banner_visible: !!data.banner_visible,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) { setErr(e?.response?.data?.detail || e?.message); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="text-[#9aa0aa]">Loading…</div>;
  if (!data) return <div className="text-[#ef4444]">Failed to load</div>;

  return (
    <div className="max-w-2xl">
      <div className="mb-5 sm:mb-6">
        <h1 className="text-xl sm:text-2xl font-bold">Update Banner</h1>
        <p className="text-sm text-[#9aa0aa] mt-1">The yellow banner shown above the transactions list.</p>
      </div>
      <div className="bg-[#161922] border border-[#262a36] rounded-2xl p-4 sm:p-6 space-y-5">
        <div>
          <label className="text-xs uppercase tracking-wider text-[#6b7280] font-medium">Banner text</label>
          <textarea
            rows={2}
            value={data.banner_text || ''}
            onChange={(e) => setData({ ...data, banner_text: e.target.value })}
            className="mt-1.5 w-full bg-[#0f1116] border border-[#2a2f3c] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-[#7c83ff] transition-colors"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-wider text-[#6b7280] font-medium">Link text</label>
          <input
            value={data.banner_link_text || ''}
            onChange={(e) => setData({ ...data, banner_link_text: e.target.value })}
            className="mt-1.5 w-full bg-[#0f1116] border border-[#2a2f3c] rounded-lg px-3 py-2.5 text-white text-sm outline-none focus:border-[#7c83ff] transition-colors"
          />
        </div>
        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={!!data.banner_visible}
            onChange={(e) => setData({ ...data, banner_visible: e.target.checked })}
            className="w-4 h-4 accent-[#7c83ff]"
          />
          <span className="text-sm text-white">Show banner on dashboard</span>
        </label>
        {err && <p className="text-sm text-[#ef4444]">{err}</p>}
        <div className="flex items-center gap-3">
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-2 bg-[#7c83ff] hover:bg-[#6770e8] text-white font-semibold rounded-lg px-4 py-2.5 disabled:opacity-60 transition-colors"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save banner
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
