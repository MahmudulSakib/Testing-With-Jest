type ButtonProps = {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
};

export default function Button({ label, onClick, disabled }: ButtonProps) {
  return (
    <button
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
    >
      {label}
    </button>
  );
}
