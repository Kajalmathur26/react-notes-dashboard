import { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";

function NotesList() {
  const { notes } = useContext(NotesContext);
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h3>Notes</h3>

      <ul>
        {notes.map((note, index) => (
          <li
            key={index}
            onClick={() => setSelected(index)}
            style={{
              cursor: "pointer",
              backgroundColor: selected === index ? "lightyellow" : ""
            }}
          >
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NotesList;