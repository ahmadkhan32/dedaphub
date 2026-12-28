// Use the same cells for the desktop table and narrow-screen, labelled rows.
export default function ReferenceTable({ label, columns, rows, compact = false }) {
  const spacing = compact ? 'py-2.5 px-3' : 'py-3 px-4';
  return (
    <table
      className="reference-table w-full text-left border-collapse text-sm"
      role="table"
      aria-label={label}
    >
      <thead role="rowgroup">
        <tr className="bg-[#222E68] text-white text-xs uppercase" role="row">
          {columns.map((column) => (
            <th className={spacing} scope="col" role="columnheader" key={column}>
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-[#EEF0F4]" role="rowgroup">
        {rows.map(({ key, cells }) => (
          <tr key={key} className="hover:bg-[#F9F9F7]" role="row">
            {cells.map((value, i) =>
              i === 0 ? (
                <th
                  className={spacing + ' font-bold text-[#222E68]'}
                  key={columns[i]}
                  scope="row"
                  role="rowheader"
                >
                  {value}
                </th>
              ) : (
                <td className={spacing} key={columns[i]} role="cell">
                  <span className="column-label" aria-hidden="true">
                    {columns[i]}
                  </span>
                  <div>{value}</div>
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
