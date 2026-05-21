export default function FormInput({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required = true,
}) {
  return (
    <div className="space-y-2">
      <label className="block text-[13px] font-bold text-slate-700">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-medium text-slate-800 outline-none transition duration-200 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-100"
      />
    </div>
  );
}