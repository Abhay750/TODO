import React, { useState, useEffect } from 'react';
import Notebox from '../Components/Notebox';
import Model from '../Components/Model';
import Notesdetail from '../Components/Notesdetail';

const Note = () => {
  const [notescreated, setNotesCreated] = useState([]);
  const [model, setModel] = useState(false);
  useEffect(() => {
    const storedNotes = localStorage.getItem("notes");
    if (storedNotes) {
      setNotesCreated(JSON.parse(storedNotes));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notescreated));
  }, [notescreated]);

  const handleDelete = (id) => {
    setNotesCreated((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <>
      <div className="nots">
        <h1 className="text-black text-4xl">Notes</h1>
      </div>

      <div className="notsarea grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-5 p-5 rounded-lg w-full min-h-[300px]">

        {notescreated.map((note) => (
          <Notesdetail 
            key={note.id}   
            notescreated={note} 
            handleDelete={handleDelete} 
          />
        ))}

        <Notebox setModel={setModel} />

        {model && (
          <Model
            model={model}
            setModel={setModel}
            setNotesCreated={setNotesCreated}
          />
        )}

      </div>
    </>
  );
};

export default Note;