function WordResult({ wordData }) {
  return (
    <div style={{ marginTop: "2rem" }}>
      <h2>{wordData.word}</h2>
      {wordData.meanings.map((meaning, idx) => (
        <div key={idx}>
          <p><strong>{meaning.partOfSpeech}:</strong></p>
          <ul>
            {meaning.definitions.map((def, i) => (
              <li key={i}>{def.definition}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default WordResult;
