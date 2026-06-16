import { useState } from "react";

const CreateGroupForm = ({
  onCreateGroup,
}) => {
  const [name, setName] =
    useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    onCreateGroup({ name });

    setName("");
  };

  return (
    <form
      onSubmit={submitHandler}
      className="space-y-4"
    >
      <input
        type="text"
        placeholder="Group Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
        className="w-full bg-zinc-800 p-3 rounded-lg"
      />

      <button
        className="bg-pink-600 px-6 py-3 rounded-lg"
      >
        Create Group
      </button>
    </form>
  );
};

export default CreateGroupForm;