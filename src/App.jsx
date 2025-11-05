import { useState, useEffect } from 'react';
import './App.css';
import { loadTasks, saveTasks } from './storage';

function App() {
  const [gorevler, setGorevler] = useState(loadTasks());
  const [yeniGorev, setYeniGorev] = useState('');
  const [filtre, setFiltre] = useState('tum');
  const [tema, setTema] = useState(() => {
    const saved = localStorage.getItem('tema');
    return saved || 'acik';
  });

  useEffect(() => {
    saveTasks(gorevler);
    localStorage.setItem('tema', tema);
    document.body.className = tema === 'koyu' ? 'dark' : '';
  }, [gorevler, tema]);

  const ekle = () => {
    if (yeniGorev.trim()) {
      const yeni = { id: Date.now(), text: yeniGorev.trim(), tamamlandi: false };
      setGorevler(prev => [...prev, yeni]);
      setYeniGorev('');
    }
  };

  const sil = (id) => {
    setGorevler(prev => prev.filter(g => g.id !== id));
  };

  const tamamla = (id) => {
    setGorevler(prev => prev.map(g => 
      g.id === id ? { ...g, tamamlandi: !g.tamamlandi } : g
    ));
  };

  const filtreliGorevler = gorevler.filter(g => {
    if (filtre === 'yapilacak') return !g.tamamlandi;
    if (filtre === 'tamamlanan') return g.tamamlandi;
    return true;
  });

  return (
    <div className={`container ${tema === 'koyu' ? 'dark' : ''}`}>
      <div className="header">
        <h1>Todo App v1.0</h1>
        <button 
          onClick={() => setTema(tema === 'acik' ? 'koyu' : 'acik')}
          className="theme-toggle"
        >
          {tema === 'acik' ? 'Dark' : 'Light'}
        </button>
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="Yeni görev ekle..."
          value={yeniGorev}
          onChange={(e) => setYeniGorev(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && ekle()}
          name="yeniGorev"
        />
        <button onClick={ekle}>Ekle</button>
      </div>

      <div className="filter-buttons">
        <button onClick={() => setFiltre('tum')} className={filtre === 'tum' ? 'active' : ''}>
          Tümü
        </button>
        <button onClick={() => setFiltre('yapilacak')} className={filtre === 'yapilacak' ? 'active' : ''}>
          Yapılacak
        </button>
        <button onClick={() => setFiltre('tamamlanan')} className={filtre === 'tamamlanan' ? 'active' : ''}>
          Tamamlanan
        </button>
      </div>

      <ul className="liste">
        {filtreliGorevler.map(g => (
          <li key={g.id} className={`gorev ${g.tamamlandi ? 'tamamlandi' : ''}`}>
            <span onClick={() => tamamla(g.id)}>{g.text}</span>
            <button className="sil" onClick={() => sil(g.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;