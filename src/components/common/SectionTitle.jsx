export default function SectionTitle({ title, subtitle, action, className = '' }) {
  return (
    <div className={`mb-6 flex flex-wrap items-end justify-between gap-3 ${className}`}>
      <div>
        <h2 className="text-2xl font-black sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1 max-w-xl text-ink-soft">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
