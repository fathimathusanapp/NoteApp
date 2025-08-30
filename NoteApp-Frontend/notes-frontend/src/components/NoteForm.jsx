import React, { useState } from "react";

function NoteForm({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("note");

  const handleSubmit = (e) => {
    e.preventDefault();
    addNote({ title, content, category });
    setTitle("");
    setContent("");
    setCategory("note");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Enter content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="note">Note</option>
        <option value="question">Question Bank</option>
        <option value="todo">To-do</option>
      </select>
      <button type="submit">Add Note</button>
    </form>
  );
}

export default NoteForm;
