import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createGroup,
  getMyGroups,
  joinGroup,
} from "../services/groupService";

import CreateGroupForm from "../components/CreateGroupForm";
import JoinGroupForm from "../components/JoinGroupForm";

const GroupDashboard = () => {
  const [groups, setGroups] =
    useState([]);

  useEffect(() => {
    fetchGroups();
  }, []);

  const navigate = useNavigate();
  const fetchGroups =
    async () => {
      try {
        const data =
          await getMyGroups();

        setGroups(data);
      } catch (error) {
        console.log(error);
      }
    };

  const handleCreateGroup =
    async (groupData) => {
      try {
        const newGroup =
          await createGroup(
            groupData
          );

        setGroups([
          newGroup,
          ...groups,
        ]);
      } catch (error) {
        console.log(error);
      }
    };

    const handleJoinGroup =
  async (groupId) => {

    try {

      await joinGroup(groupId);

      const updatedGroups =
        await getMyGroups();

      setGroups(updatedGroups);

      alert(
        "Joined Group Successfully"
      );

    } catch (error) {

      console.log(error);

      alert(
        "Unable to join group"
      );

    }

  };

  return (
    <div className="min-h-screen bg-black text-white font-mono p-8">

      <h1 className="text-4xl font-bold text-pink-500 mb-8">
        Digi-Split
      </h1>

      <div className="bg-zinc-900 p-6 rounded-2xl mb-8">
        <CreateGroupForm
          onCreateGroup={
            handleCreateGroup
          }
        />
      </div>

      <div className="bg-zinc-900 p-6 rounded-2xl mb-8">
  <JoinGroupForm
    onJoinGroup={
      handleJoinGroup
    }
  />
</div>

     
      <div className="space-y-4">
  {groups.map((group) => (
    <div
      key={group._id}
      onClick={() =>
        navigate(`/groups/${group._id}`)
      }
      className="bg-zinc-900 p-6 rounded-2xl border border-pink-500/20 cursor-pointer hover:border-pink-500 transition"
    >
      <h2 className="text-xl font-bold">
        {group.name}
      </h2>

      <p className="text-zinc-400 text-sm mt-2">
        Group ID: {group._id}
      </p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          navigator.clipboard.writeText(group._id);
          alert("Group ID copied!");
        }}
        className="mt-3 bg-pink-600 px-3 py-2 rounded-lg hover:bg-pink-700"
      >
        Copy Group ID
      </button>
    </div>



  ))}
</div>

    </div>
  );
};

export default GroupDashboard;