const rows = [
  { size: "S", chest: "36-38", length: "27", shoulder: "18" },
  { size: "M", chest: "39-41", length: "28", shoulder: "19" },
  { size: "L", chest: "42-44", length: "29", shoulder: "20" },
  { size: "XL", chest: "45-47", length: "30", shoulder: "21" },
  { size: "XXL", chest: "48-50", length: "31", shoulder: "22" },
];

export default function SizeGuide() {
  return (
    <div>
      <p className="text-sm text-ash mb-6 leading-relaxed">
        All measurements in inches. SKZM pieces are cut oversized by design —
        if you want a true-to-body fit, size down.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-mono">
          <thead>
            <tr className="border-b border-line text-ash uppercase tracking-widest2">
              <th className="py-3 pr-4">Size</th>
              <th className="py-3 pr-4">Chest</th>
              <th className="py-3 pr-4">Length</th>
              <th className="py-3">Shoulder</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.size} className="border-b border-line/50 text-bone">
                <td className="py-3 pr-4 font-semibold">{r.size}</td>
                <td className="py-3 pr-4">{r.chest}</td>
                <td className="py-3 pr-4">{r.length}</td>
                <td className="py-3">{r.shoulder}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
