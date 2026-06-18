interface SpecTableProps {
  specs: Record<string, string>;
}

export default function SpecTable({ specs }: SpecTableProps) {
  const entries = Object.entries(specs);
  return (
    <div className="overflow-hidden rounded-lg" style={{ border: "1px solid #222222" }}>
      <table className="w-full text-sm">
        <tbody>
          {entries.map(([key, value], index) => (
            <tr
              key={key}
              style={{ backgroundColor: index % 2 === 0 ? "#161616" : "#111111" }}
            >
              <td
                className="px-4 py-3 font-medium"
                style={{ color: "#9ca3af", width: "45%", borderRight: "1px solid #222222" }}
              >
                {key}
              </td>
              <td className="px-4 py-3 font-semibold text-white">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
