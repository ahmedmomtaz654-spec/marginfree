export default function Loading() {
  return (
    <div className="grid min-h-[40vh] place-items-center" role="status" aria-live="polite">
      <span className="size-10 animate-spin rounded-full border-4 border-brand/20 border-t-brand" />
      <span className="sr-only">Loading…</span>
    </div>
  )
}
