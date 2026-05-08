import { useState, useEffect } from "react";
import MembersTable from "./MembersTable";

const API_URL = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

function UserSection() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        setMembers(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center text-slate-400 mt-8">Loading...</p>;
  }

  return (
    <div>
      <MembersTable members={members} showActions={false} />
    </div>
  );
}

export default UserSection;
