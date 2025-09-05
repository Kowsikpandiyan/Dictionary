import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WordResult from "./components/WordResult";

function App() {
  const [wordData, setWordData] = useState(null);

  const searchWord = async (word) => {
    try {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      const data = await res.json();
      setWordData(data[0]);
    } catch (err) {
      console.error("Error fetching word:", err);
      setWordData(null);
    }
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>📘 React Dictionary App (Vite)</h1>
      <SearchBar onSearch={searchWord} />
      {wordData && <WordResult wordData={wordData} />}
    </div>
  );
}

export default App;
