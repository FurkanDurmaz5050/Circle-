// Dilek Ağacı — mistik "niyet gönderme" töreni.
// Sahnenin tamamı kendi içinde çalışan /public/dilek-tree.html dosyasında.
// Uygulamanın mobil kolon genişliğinde (max-w-md), alt menünün üstünde tam ekran gösterilir.
export default function TreePage() {
  return (
    <iframe
      src="/dilek-tree.html"
      title="Dilek Ağacı"
      className="fixed left-1/2 top-0 z-30 w-full max-w-md -translate-x-1/2 border-0 bg-transparent"
      style={{ height: "calc(100dvh - 72px)" }}
      allow="autoplay"
    />
  )
}
