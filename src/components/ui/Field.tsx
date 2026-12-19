export function Field({ label, name, type = "text", placeholder, required }: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <label className="block text-sm font-medium text-charcoal">
      {label}{required && <span className="text-red-600"> *</span>}
      <input name={name} type={type} placeholder={placeholder} required={required}
        className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 text-sm outline-none transition placeholder:text-charcoal/40 focus:border-emerald focus:ring-2 focus:ring-emerald/25" />
    </label>
  );
}
export function TextArea({ label, name, placeholder }: { label: string; name: string; placeholder?: string }) {
  return (
    <label className="block text-sm font-medium text-charcoal">
      {label}
      <textarea name={name} placeholder={placeholder} rows={4}
        className="mt-1.5 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 text-sm outline-none transition placeholder:text-charcoal/40 focus:border-emerald focus:ring-2 focus:ring-emerald/25" />
    </label>
  );
}
