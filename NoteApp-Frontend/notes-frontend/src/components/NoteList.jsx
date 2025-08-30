import React, { useState } from "react";

function NoteList({ notes, deleteNote, updateNote }) {
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ title: "", content: "", category: "note" });

  const startEdit = (note) => {
    setEditId(note.id);
    setEditData(note);
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const saveEdit = () => {
    updateNote(editId, editData);
    setEditId(null);
  };

  return (
    <div>
      <h2>All Notes</h2>
      {notes.map((note) => (
        <div key={note.id} style={{ border: "1px solid black", padding: "10px", margin: "5px" }}>
          {editId === note.id ? (
            <>
              <input
                type="text"
                name="title"
                value={editData.title}
                onChange={handleEditChange}
              />
              <textarea
                name="content"
                value={editData.content}
                onChange={handleEditChange}
              />
              <select
                name="category"
                value={editData.category}
                onChange={handleEditChange}
              >
                <option value="note">Note</option>
                <option value="question">Question Bank</option>
                <option value="todo">To-do</option>
              </select>
              <button onClick={saveEdit}>Save</button>
              <button onClick={() => setEditId(null)}>Cancel</button>
            </>
          ) : (
            <>
              <h3>{note.title} ({note.category})</h3>
              <p>{note.content}</p>
              <button onClick={() => startEdit(note)}>Edit</button>
              <button onClick={() => deleteNote(note.id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default NoteList;
