import clsx from 'clsx'

interface Props {
  label: string
  value: number
  sides: number
  color: string
  accent: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeMap: Record<NonNullable<Props['size']>, number> = {
  sm: 54,
  md: 72,
  lg: 84,
}

export function FlatDie({ label, value, sides, color, accent, size = 'md' }: Props) {
  return (
    <div className="flat-die">
      <div
        className={clsx('flat-die__body', `flat-die__body--${size}`)}
        style={{ background: color, boxShadow: `0 0 0 3px ${accent}, 0 12px 24px rgba(0,0,0,0.35)` }}
      >
        <div className="flat-die__shine" />
        <div className="flat-die__value" style={{ fontSize: sizeMap[size] / 2.6 }}>
          {value}
        </div>
        <div className="flat-die__label">d{sides}</div>
      </div>
      <div className="flat-die__caption" style={{ color: accent }}>
        {label}
      </div>
    </div>
  )
}
