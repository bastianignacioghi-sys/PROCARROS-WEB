interface SpecTableProps {
  specs: Record<string, string>;
}

export default function SpecTable({ specs }: SpecTableProps) {
  const entries = Object.entries(specs);
  return (
    <div className="overflow-hidden rounded-lg" style={{ border: "1px solid #e5e5e5" }}>
      <table className="w-full text-sm">
        <tbody>
          {entries.map(([key, value], index) => (
            <tr
              key={key}
              style={{ backgroundColor: index % 2 === 0 ? "#f7f7f7" : "#ffffff" }}
            >
              <td
                className="px-4 py-3 font-medium"
                style={{ color: "#6b7280", width: "45%", borderRight: "1px solid #e5e5e5" }}
              >
                {key}
              </td>
              <td className="px-4 py-3 font-semibold" style={{ color: "#111111" }}>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
