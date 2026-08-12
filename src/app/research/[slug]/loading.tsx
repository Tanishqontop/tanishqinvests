export default function ResearchArticleLoading() {
  return (
    <div className="section-padding pt-24">
      <div className="container-wide max-w-3xl animate-pulse">
        <div className="mb-8 h-4 w-32 rounded bg-muted" />
        <div className="mb-4 flex gap-2">
          <div className="h-6 w-24 rounded-full bg-muted" />
          <div className="h-6 w-20 rounded-full bg-muted" />
        </div>
        <div className="h-10 w-3/4 rounded bg-muted" />
        <div className="mt-4 h-5 w-full rounded bg-muted" />
        <div className="mt-2 h-5 w-2/3 rounded bg-muted" />
        <div className="mt-12 space-y-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-4 rounded bg-muted" style={{ width: `${90 - i * 5}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
