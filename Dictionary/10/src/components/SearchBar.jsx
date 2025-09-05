import { useState } from "react";

function SearchBar({ onSearch }) {
  const [word, setWord] = useState("");

  const handleSearch = () => {
    if (word.trim() !== "") onSearch(word);
  };

  return (
    <div>
      <input
        type="text"
        value={word}
        onChange={(e) => setWord(e.target.value)}
        placeholder="Enter a word"
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default SearchBar;
