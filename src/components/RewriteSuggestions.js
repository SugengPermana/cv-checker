export default function RewriteSuggestions({ suggestions }) {
  return (
    <div className="my-8">
      <h2 className="text-2xl font-black uppercase mb-6">Saran Perbaikan (Before / After)</h2>
      <div className="space-y-6">
        {suggestions?.map((item, index) => (
          <div key={index} className="border-4 border-black p-6 bg-yellow-50 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="border-2 border-black p-4 bg-rose-50">
                <span className="font-bold text-rose-700 block mb-1">Sebelum:</span>
                <p className="font-mono text-sm">{item.original}</p>
              </div>
              <div className="border-2 border-black p-4 bg-emerald-50">
                <span className="font-bold text-emerald-700 block mb-1">Sesudah:</span>
                <p className="font-mono text-sm">{item.suggested}</p>
              </div>
            </div>
            <p className="text-sm font-semibold">Alasan: <span className="font-normal">{item.reason}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
}
