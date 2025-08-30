import React, { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import './App.css';


function App() {
  const [notes, setNotes] = useState([]);
  const API_URL = "http://127.0.0.1:8000/api/notes/"; // Adjust if needed

  // Fetch notes from backend
  const fetchNotes = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Add new note
  const addNote = async (note) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(note),
      });
      if (response.ok) {
        fetchNotes();
      }
    } catch (error) {
      console.error("Error adding note:", error);
    }
  };

  // Update note
  const updateNote = async (id, updatedNote) => {
    try {
      const response = await fetch(`${API_URL}${id}/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedNote),
      });
      if (response.ok) {
        fetchNotes();
      }
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  // Delete note
  const deleteNote = async (id) => {
    try {
      await fetch(`${API_URL}${id}/`, { method: "DELETE" });
      setNotes(notes.filter((note) => note.id !== id));
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  return (
    <div className="container">
      <h1>My Notes App</h1>
      <NoteForm addNote={addNote} />
      <NoteList notes={notes} deleteNote={deleteNote} updateNote={updateNote} />
    </div>
  );
}

export default App;
