import { Link } from 'react-router'

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  sun: 'bg-sun text-ink hover:brightness-95',
  dark: 'bg-ink text-white hover:bg-ink/90',
  outline: 'border-2 border-ink/15 bg-white text-ink hover:border-ink',
  ghost: 'text-ink hover:bg-ink/5',
}
const sizes = { sm: 'min-h-9 px-3 text-sm', md: 'min-h-11 px-5', lg: 'min-h-12 px-7 text-lg' }

export default function Button({ to, href, variant = 'primary', size = 'md', className = '', children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-lg font-bold transition active:scale-[0.97] disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button type="button" className={cls} {...rest}>{children}</button>
}
