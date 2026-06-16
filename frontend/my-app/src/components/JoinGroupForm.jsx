import { useState } from "react";

const JoinGroupForm = ({ onJoinGroup }) => {

  const [groupId, setGroupId] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    onJoinGroup(groupId);

    setGroupId("");
  };

  return (
    <div className="bg-zinc-900 border border-pink-500/20 rounded-2xl p-6 mb-8">

      <h2 className="text-2xl font-bold text-pink-500 mb-6">
        Join Existing Group
      </h2>

      <form
        onSubmit={submitHandler}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Paste Group ID"
          value={groupId}
          onChange={(e) =>
            setGroupId(e.target.value)
          }
          className="w-full bg-zinc-800 p-3 rounded-lg"
        />

        <button
          className="bg-green-600 px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Join Group
        </button>
      </form>

    </div>
  );
};

export default JoinGroupForm;