function MembersTable({ members, showActions, onDelete }) {
  return (
    <div className="rounded-lg shadow-sm overflow-hidden border border-slate-200">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-100 text-slate-700 uppercase text-xs">
          <tr>
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Last Name</th>
            <th className="px-6 py-3">Position</th>
            {showActions && <th className="px-6 py-3">Action</th>}
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr
              key={member.id}
              className="border-t border-slate-100 even:bg-slate-50 hover:bg-indigo-50"
            >
              <td className="px-6 py-3 text-slate-900">{member.name}</td>
              <td className="px-6 py-3 text-slate-900">{member.lastName}</td>
              <td className="px-6 py-3 text-slate-900">{member.position}</td>
              {showActions && (
                <td className="px-6 py-3">
                  <button
                    onClick={() => onDelete(member.id)}
                    className="text-red-500 hover:text-red-700 font-medium"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MembersTable;
