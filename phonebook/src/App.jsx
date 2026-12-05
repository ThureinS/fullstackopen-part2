import { useState } from "react";

const App = () => {
  // eslint-disable-next-line no-unused-vars
  const [persons, setPersons] = useState([{ name: "Arto Hellas" }]);
  // eslint-disable-next-line no-unused-vars
  const [newName, setNewName] = useState("");

  return (
    <div>
      <h2>Phonebook</h2>
      <form>
        <div>
          name: <input />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
    </div>
  );
};

export default App;
