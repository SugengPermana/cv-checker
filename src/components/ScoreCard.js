export default function ScoreCard({ overallScore, atsScore }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
      <div className="border-4 border-black p-6 bg-emerald-200 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-xl font-black uppercase">Overall Score</h2>
        <p className="text-6xl font-black mt-4">{overallScore}<span className="text-2xl font-bold">/100</span></p>
      </div>
      <div className="border-4 border-black p-6 bg-cyan-200 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-xl font-black uppercase">ATS Score</h2>
        <p className="text-6xl font-black mt-4">{atsScore}<span className="text-2xl font-bold">/100</span></p>
      </div>
    </div>
  );
}
