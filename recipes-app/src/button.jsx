import React ,{ useState } from "react";

function AddColorForm() {
  const [title, setTitle] = useState("");

  const submit = (e) => {
    e.preventDefault();
    alert(`Submitting: ${title}`);
    setTitle("");
  };

  return (
    <form onSubmit={submit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Color title..."
      />
      <button>ADD</button>
    </form>
  );
}

export default AddColorForm;