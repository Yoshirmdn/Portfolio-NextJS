type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  rows?: number;
  placeholder?: string;
  type?: string;
};

export default function Field({
  label,
  value,
  onChange,
  textarea,
  rows = 4,
  placeholder,
  type = "text",
}: Props) {
  return (
    <label className="dash-field">
      <span className="mono-label">{label}</span>
      {textarea ? (
        <textarea
          data-lenis-prevent
          rows={rows}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}
