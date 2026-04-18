"use client";

import { useState } from "react";

export default function NoteForm({ onAdd }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  };

  return (
    <div className="input-group">
      <input
        placeholder="Nhập ghi chú mới..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>+ Thêm</button>
    </div>
  );
}