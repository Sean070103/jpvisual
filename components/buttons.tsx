import React from 'react'

interface CinematicButtonProps {
  children: React.ReactNode
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export function CinematicButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
}: CinematicButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center px-8 py-4
    font-semibold tracking-wide text-base
    transition-all duration-500 ease-out
    relative overflow-hidden group
  `

  const variantStyles = {
    primary: `
      bg-yellow-500 text-black
      hover:bg-yellow-400
      border border-yellow-500 hover:border-yellow-400
      shadow-lg hover:shadow-xl
    `,
    secondary: `
      bg-transparent text-white
      border border-white hover:border-yellow-500
      hover:text-yellow-500
      hover:shadow-lg
    `,
  }

  const Component = href ? 'a' : 'button'

  return (
    <Component
      href={href}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
        {children}
      </span>
      <div className="absolute inset-0 bg-yellow-500 opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
    </Component>
  )
}

export function GoldAccentButton({
  children,
  onClick,
  href,
  className = '',
}: Omit<CinematicButtonProps, 'variant'>) {
  return (
    <CinematicButton
      onClick={onClick}
      href={href}
      variant="primary"
      className={className}
    >
      {children}
    </CinematicButton>
  )
}

export function OutlineButton({
  children,
  onClick,
  href,
  className = '',
}: Omit<CinematicButtonProps, 'variant'>) {
  return (
    <CinematicButton
      onClick={onClick}
      href={href}
      variant="secondary"
      className={className}
    >
      {children}
    </CinematicButton>
  )
}
