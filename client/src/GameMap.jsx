import { useState } from "react";

const tiles = [
  ["🌲", "🌲", "🌲", "🌲", "🌲"],
  ["🌲", "⬜", "⬜", "⬜", "🌲"],
  ["🌲", "⬜", "🧙", "⬜", "🌲"],
  ["🌲", "⬜", "⬜", "⬜", "🌲"],
  ["🌲", "🌲", "🌲", "🌲", "🌲"],
];

export default function GameMap() {
  const [health, setHealth] = useState(100);
  const [mana, setMana] = useState(100);
  const [log, setLog] = useState(["The Grim Wizard enters the forest..."]);

  const addLog = (line) => setLog((prev) => [...prev.slice(-4), line]);

  const attack = () => {
    addLog("You strike with your staff! The goblin staggers.");
  };

  const fireball = () => {
    if (mana < 10) {
      addLog("Not enough mana to cast Fireball!");
      return;
    }
    setMana((m) => m - 10);
    addLog("You cast Fireball! The forest burns.");
  };

  const drinkPotion = () => {
    setHealth((h) => Math.min(100, h + 20));
    addLog("You drink a potion. +20 health.");
  };

  return (
    <div className="game">
      <h1>🧙 Grim Wizard</h1>

      <div className="panel">
        {tiles.map((row, y) => (
          <div key={y}>
            {row.map((tile, x) => (
              <span
                key={x}
                style={{
                  fontSize: "2rem",
                }}
              >
                {tile}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="panel">
        <h2>Wizard Stats</h2>
        <p>❤️ Health: {health}</p>
        <p>🔮 Mana: {mana}</p>
        <p>⭐ Level: 1</p>
      </div>

      <div className="controls">
        <button onClick={attack}>⚔️ Attack</button>
        <button onClick={fireball}>🔥 Fireball</button>
        <button onClick={drinkPotion}>🧪 Drink Potion</button>
      </div>

      <div className="log">
        <h3>Battle Log</h3>
        {log.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
}
