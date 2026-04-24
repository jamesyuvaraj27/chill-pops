export default function Marquee() {
  const items = [
    '🍦 100% Natural Ingredients',
    '🌿 No Artificial Colours',
    '🍓 Fresh Fruit Pops',
    '🥭 Handmade Daily',
    '✨ Premium Quality',
    '🍋 Refreshing Flavours',
    '💗 Pure Happiness',
    '🥥 Naturally Made',
  ];

  const doubled = [...items, ...items];

  return (
    <div className="marquee-wrapper">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <div key={i} className="marquee-item">
            <span>{item}</span>
            <span className="marquee-dot" />
          </div>
        ))}
      </div>
    </div>
  );
}
