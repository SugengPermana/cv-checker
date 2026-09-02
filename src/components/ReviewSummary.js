export default function ReviewSummary({ summary }) {
  return (
    <div className="border-4 border-black p-6 bg-purple-100 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] my-8">
      <h2 className="text-xl font-black uppercase mb-4">Ringkasan Eksekutif</h2>
      <p className="text-lg leading-relaxed">{summary}</p>
    </div>
  );
}
