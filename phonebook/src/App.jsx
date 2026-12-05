import { useState } from "react";

const App = () => {
  // eslint-disable-next-line no-unused-vars
  const [persons, setPersons] = useState([{ name: "Arto Hellas" }]);
  // eslint-disable-next-line no-unused-vars
  const [newName, setNewName] = useState("");

  const handleNewName = (event) => {
    setNewName(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nameObj = {
      name: newName,
    };
    setPersons(persons.concat(nameObj));
    setNewName("");
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={handleSubmit}>
        <div>
          name: <input value={newName} onChange={handleNewName} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map((person) => (
        <div key={person.name}>{person.name}</div>
      ))}
    </div>
  );
};

export default App;
