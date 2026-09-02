export default function StrengthWeakness({ strengths, weaknesses }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
      <div className="border-4 border-black p-6 bg-lime-100 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-xl font-black uppercase mb-4 text-green-800">Kelebihan</h2>
        <ul className="list-disc pl-5 space-y-2">
          {strengths?.map((item, index) => (
            <li key={index} className="font-medium">{item}</li>
          ))}
        </ul>
      </div>
      <div className="border-4 border-black p-6 bg-rose-100 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-xl font-black uppercase mb-4 text-rose-800">Kelemahan</h2>
        <ul className="list-disc pl-5 space-y-2">
          {weaknesses?.map((item, index) => (
            <li key={index} className="font-medium">{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
