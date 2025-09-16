import { useState, useEffect } from 'react';
import { DIGIMON_DATA } from './data';
import Header from './components/Header';
import DigimonList from './components/DigimonList';
import DigimonDetail from './components/DigimonDetail';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState('list');
  const [selectedDigimon, setSelectedDigimon] = useState(null);
  const [digimonData, setDigimonData] = useState(DIGIMON_DATA);

  // Roteamento por hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#/' || hash === '') {
        setCurrentView('list');
        setSelectedDigimon(null);
      } else if (hash.startsWith('#/digimon/')) {
        const digimonName = decodeURIComponent(hash.replace('#/digimon/', ''));
        const digimon = digimonData.digimons.find(d => 
          d.name.toLowerCase() === digimonName.toLowerCase()
        );
        if (digimon) {
          setCurrentView('detail');
          setSelectedDigimon(digimon);
        } else {
          setCurrentView('list');
          setSelectedDigimon(null);
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Executar na montagem inicial

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [digimonData]);

  // Carregar dados do localStorage na inicialização
  useEffect(() => {
    const savedData = localStorage.getItem('digimon-data');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setDigimonData(parsedData);
      } catch (error) {
        console.error('Erro ao carregar dados do localStorage:', error);
      }
    }
  }, []);

  // Salvar dados no localStorage quando mudarem
  useEffect(() => {
    localStorage.setItem('digimon-data', JSON.stringify(digimonData));
  }, [digimonData]);

  const handleDigimonSelect = (digimon) => {
    setSelectedDigimon(digimon);
    window.location.hash = `#/digimon/${encodeURIComponent(digimon.name)}`;
  };

  const handleDataUpdate = (newData) => {
    setDigimonData(newData);
  };

  const navigateToList = () => {
    window.location.hash = '#/';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-digimon-dark via-purple-900/20 to-digimon-dark">
      <Header 
        onDataUpdate={handleDataUpdate}
        currentData={digimonData}
      />
      
      <main className="container mx-auto px-4 py-8">
        {currentView === 'list' && (
          <DigimonList 
            digimons={digimonData.digimons}
            onDigimonSelect={handleDigimonSelect}
          />
        )}
        
        {currentView === 'detail' && selectedDigimon && (
          <DigimonDetail 
            digimon={selectedDigimon}
            allDigimons={digimonData.digimons}
            onDigimonSelect={handleDigimonSelect}
            onBackToList={navigateToList}
          />
        )}
      </main>
    </div>
  );
}

export default App;
