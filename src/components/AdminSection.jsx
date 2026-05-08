import { useState, useEffect } from "react";
import MembersTable from "./MembersTable";

const API_URL = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

function AdminSection() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [position, setPosition] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        setMembers(data);
        setLoading(false);
      });
  }, []);

  function handleSave() {
    if (!name || !lastName || !position) return;

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, lastName, position }),
    })
      .then((response) => response.json())
      .then((newMember) => {
        setMembers([...members, newMember]);
        setName("");
        setLastName("");
        setPosition("");
      });
  }

  function handleDelete(memberId) {
    fetch(`${API_URL}/${memberId}`, { method: "DELETE" }).then(() => {
      setMembers(members.filter((member) => member.id !== memberId));
    });
  }

  if (loading) {
    return <p className="text-center text-slate-500 mt-8">Loading...</p>;
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-800 mb-4">
        Create User Here
      </h2>

      <div className="flex gap-3 mb-8">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 border border-slate-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="flex-1 border border-slate-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="text"
          placeholder="Position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="flex-1 border border-slate-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-md hover:bg-indigo-700"
        >
          Save
        </button>
      </div>

      <MembersTable
        members={members}
        showActions={true}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default AdminSection;
