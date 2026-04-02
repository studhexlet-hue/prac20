import { useState } from 'react';
import './App.css';

// База эмодзи с ключевыми словами
const emojiData = [
  {
    symbol: '💯',
    title: '100',
    keywords: ['hundred', 'points', 'symbol', 'wow', 'win', 'perfect', 'parties']
  },
  {
    symbol: '🔢',
    title: '1234',
    keywords: ['input symbol for numbers', 'symbol', 'numbers', 'keycap']
  },
  {
    symbol: '🎉',
    title: 'Tada',
    keywords: ['party', 'celebration', 'wow', 'congratulations']
  },
  {
    symbol: '✨',
    title: 'Sparkles',
    keywords: ['stars', 'shiny', 'magic', 'perfect']
  },
  {
    symbol: '🌟',
    title: 'Glowing Star',
    keywords: ['star', 'shining', 'win', 'perfect']
  },
  {
    symbol: '🏆',
    title: 'Trophy',
    keywords: ['win', 'prize', 'champion', 'points']
  }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmojis = emojiData.filter(emoji =>
    emoji.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emoji.keywords.some(keyword =>
      keyword.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Emoji Finder</h1>
        <p className="subtitle">Find emoji by keywords</p>

        <input
          type="text"
          className="search-input"
          placeholder="Placeholder"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="results-grid">
          {filteredEmojis.map((emoji, index) => (
            <div key={index} className="emoji-card">
              <div className="emoji-symbol">{emoji.symbol}</div>
              <div className="emoji-title">{emoji.title}</div>
              <div className="emoji-keywords">{emoji.keywords.join(', ')}</div>
            </div>
          ))}
        </div>

        {filteredEmojis.length === 0 && (
          <div className="no-results">No emojis found 😢</div>
        )}
      </div>
    </div>
  );
}

export default App;