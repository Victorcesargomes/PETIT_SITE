export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-brand-beige/30 border-t-brand-beige rounded-full animate-spin" />
        <span className="text-sm text-muted-foreground tracking-wide">Carregando</span>
      </div>
    </div>
  )
}
