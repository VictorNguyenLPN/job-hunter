export function Permission({
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}) {
  return (
    <label className="flex min-h-(--control-height) cursor-pointer items-center justify-between gap-4 py-(--cell-padding) text-sm has-disabled:cursor-default">
      <span className="space-y-1">
        <span className="setting-heading block">{label}</span>
        {description && (
          <span className="text-muted-foreground block text-pretty">
            {description}
          </span>
        )}
      </span>
      <input
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.checked)}
        className="bg-secondary checked:bg-primary ring-input checked:ring-primary relative h-(--switch-height) w-(--icon-button-size) shrink-0 cursor-pointer appearance-none rounded-full ring-1 ring-inset before:absolute before:top-1 before:left-1 before:size-[calc(var(--switch-height)-0.5rem)] before:rounded-full before:bg-foreground before:content-[''] checked:before:translate-x-5 checked:before:bg-primary-foreground disabled:cursor-default disabled:opacity-50"
      />
    </label>
  );
}
