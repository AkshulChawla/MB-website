import type { InputHTMLAttributes } from 'react'
import { useId } from 'react'

type InputProps = {
  label?: string
  hint?: string
  className?: string
} & InputHTMLAttributes<HTMLInputElement>

export default function Input({ label, hint, className = '', ...props }: InputProps) {
  const id = useId()

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <input
        id={id}
        className="h-11 rounded-btn border border-line bg-surface px-4 text-sm text-foreground
          placeholder:text-muted/70 transition-colors duration-200
          focus:border-accent/50 focus:outline-none"
        {...props}
      />
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </div>
  )
}
