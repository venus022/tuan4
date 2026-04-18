"use client";

export default function NoteList({ notes, onDelete }) {
  return (
    <div>
      {notes.map((note) => (
        <div className="note" key={note.id}>
          <span>{note.text}</span>
          <button onClick={() => onDelete(note.id)}>Xóa</button>
        </div>
      ))}
    </div>
  );
}