import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type CommonProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
  className?: string
}

type ButtonAsButton = CommonProps & { href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>

type ButtonAsLink = CommonProps & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>

type ButtonProps = ButtonAsButton | ButtonAsLink

const base =
  'inline-flex items-center justify-center gap-2 rounded-btn font-semibold tracking-tight ' +
  'transition-[background-color,border-color,color,transform] duration-200 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ' +
  'disabled:pointer-events-none disabled:opacity-40 ' +
  'active:translate-y-px'

const variants = {
  primary:
    'bg-gradient-to-b from-[#ffe56a] to-[#f5a623] text-navy shadow-[inset_0_1px_0_rgb(255_255_255/40%)] hover:from-[#fff1a3] hover:to-[#ffb020]',
  secondary:
    'border border-line-strong bg-transparent text-foreground hover:border-accent/70 hover:bg-accent/10',
  ghost: 'font-medium text-muted hover:text-foreground',
}

const sizes = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
}

function isExternal(href: string, target?: string) {
  return /^(https?:|mailto:|tel:)/.test(href) || target === '_blank'
}

/** Renders a router link or `<a>` when `href` is provided, otherwise a `<button>`. */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (props.href !== undefined) {
    const { href, ...anchorProps } = props
      if (!isExternal(href, anchorProps.target)) {
        return (
          <Link to={href} className={classes} onClick={anchorProps.onClick}>
            {children}
          </Link>
        )
      }
    return (
      <a className={classes} href={href} {...anchorProps}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
