"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const words = [
  { word: "Apple", definition: "A fruit that grows on trees." },
  { word: "JavaScript", definition: "A programming language used for web development." },
  { word: "React", definition: "A JavaScript library for building user interfaces." },
  { word: "Node.js", definition: "A JavaScript runtime built on Chrome's V8 engine." },
];

export default function MatchWords() {
  const [shuffledDefs, setShuffledDefs] = useState(() => {
    const defs = words.map((w) => w.definition);
    for (let i = defs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [defs[i], defs[j]] = [defs[j], defs[i]];
    }
    return defs;
  });

  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [selectedDef, setSelectedDef] = useState<string | null>(null);
  const [matches, setMatches] = useState<Array<{ word: string; definition: string }>>([]);

  const handleWordClick = (word: string) => {
    setSelectedWord(word);
  };

  const handleDefClick = (definition: string) => {
    setSelectedDef(definition);
  };

  const handleMatch = () => {
    if (selectedWord && selectedDef) {
      const wordObj = words.find((w) => w.word === selectedWord);
      if (wordObj && wordObj.definition === selectedDef) {
        setMatches((prev) => [...prev, { word: selectedWord, definition: selectedDef }]);
      }
      setSelectedWord(null);
      setSelectedDef(null);
    }
  };

  return (
    <section className="w-full max-w-2xl mx-auto mt-8">
      <h2 className="text-xl font-semibold mb-4">Match Words to Definitions</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-medium mb-2">Words</h3>
          <ul className="space-y-2">
            {words.map((w) => (
              <li
                key={w.word}
                className={`cursor-pointer p-2 rounded ${
                  selectedWord === w.word ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}
                onClick={() => handleWordClick(w.word)}
              >
                {w.word}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-medium mb-2">Definitions</h3>
          <ul className="space-y-2">
            {shuffledDefs.map((d) => (
              <li
                key={d}
                className={`cursor-pointer p-2 rounded ${
                  selectedDef === d ? "bg-primary text-primary-foreground" : "bg-muted"
                }`}
                onClick={() => handleDefClick(d)}
              >
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-4 flex justify-center">
        <Button onClick={handleMatch} disabled={!selectedWord || !selectedDef}>
          Match
        </Button>
      </div>
      {matches.length > 0 && (
        <div className="mt-6">
          <h3 className="font-medium mb-2">Matches</h3>
          <ul className="space-y-2">
            {matches.map((m, idx) => (
              <li key={idx} className="p-2 bg-green-100 rounded">
                <strong>{m.word}</strong> – {m.definition}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
