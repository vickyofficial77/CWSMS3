export default function Table({ columns, data, actions }) {
  return (
    <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
      <div className="border-b border-slate-100 bg-slate-50 px-6 py-4">
        <p className="text-sm font-black text-slate-800">Records</p>
        <p className="mt-1 text-xs font-medium text-slate-500">
          View saved information in a clean table format.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-white">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-6 py-4 text-[11px] font-black uppercase tracking-[0.12em] text-slate-400"
                >
                  {col.label}
                </th>
              ))}

              {actions && (
                <th className="px-6 py-4 text-[11px] font-black uppercase tracking-[0.12em] text-slate-400">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (actions ? 1 : 0)}
                  className="px-6 py-12 text-center"
                >
                  <div className="mx-auto max-w-sm">
                    <p className="text-sm font-black text-slate-700">
                      No records found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Saved data will appear here.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr
                  key={index}
                  className="group transition duration-200 hover:bg-slate-50"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className="px-6 py-4 text-sm font-semibold text-slate-700"
                    >
                      {row[col.key]}
                    </td>
                  ))}

                  {actions && (
                    <td className="px-6 py-4">
                      {actions(row)}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}