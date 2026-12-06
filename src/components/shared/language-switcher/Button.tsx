import { cn } from 'cn'

interface Props {
  value: string
  active: boolean
  isPending: boolean
  onChange: (value: string) => void
}

export default function Button({ value, active, onChange, isPending }: Props) {
  return (
    <button
      key={value}
      type="button"
      aria-pressed={active}
      onClick={() => onChange(value)}
      className={cn(
        'rounded-sm px-sm py-xs text-label-sm transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focus-ring',
        active
          ? 'bg-primary text-on-primary'
          : 'text-on-surface-muted hover:bg-surface-hover hover:text-on-surface',
        isPending && 'opacity-60 pointer-events-none'
      )}
    >
      {value.toUpperCase()}
    </button>
  )
}
