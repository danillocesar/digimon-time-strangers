import { useState, useMemo } from 'react';

const DigimonDetail = ({ digimon, allDigimons, onDigimonSelect, onBackToList }) => {
  const [maxDepth] = useState(6);
  const [visitedInBranch, setVisitedInBranch] = useState(new Set());

  const digimonMap = useMemo(() => {
    const map = new Map();
    allDigimons.forEach(d => map.set(d.name.toLowerCase(), d));
    return map;
  }, [allDigimons]);

  const getStageColor = (stage) => {
    const stageColors = {
      'In-Training': 'from-yellow-500 to-orange-500',
      'Rookie': 'from-green-500 to-emerald-500',
      'Champion': 'from-blue-500 to-cyan-500',
      'Ultimate': 'from-purple-500 to-violet-500',
      'Mega': 'from-red-500 to-pink-500',
      'Unknown': 'from-gray-500 to-gray-600'
    };
    return stageColors[stage] || stageColors['Unknown'];
  };

  const getAttributeColor = (attribute) => {
    const attributeColors = {
      'Vaccine': 'from-green-500 to-emerald-500',
      'Virus': 'from-red-500 to-rose-500',
      'Data': 'from-blue-500 to-cyan-500',
      'Free': 'from-yellow-500 to-amber-500',
      'Unknown': 'from-gray-500 to-gray-600'
    };
    return attributeColors[attribute] || attributeColors['Unknown'];
  };

  const renderEvolutionTree = (digimonName, depth = 0, visited = new Set()) => {
    if (depth >= maxDepth) return null;
    
    const currentDigimon = digimonMap.get(digimonName.toLowerCase());
    if (!currentDigimon) return null;

    // Verificar loop
    if (visited.has(digimonName.toLowerCase())) {
      return (
        <div className="text-red-400 text-sm italic">
          (loop: {digimonName})
        </div>
      );
    }

    const newVisited = new Set(visited);
    newVisited.add(digimonName.toLowerCase());

    return (
      <div className="ml-4 border-l border-purple-500/30 pl-4">
        <div className="flex items-center gap-3 mb-2 p-2 rounded-lg hover:bg-gray-700/30 transition-colors">
          {/* Avatar com imagem */}
          <div className="w-8 h-8 bg-gray-600 rounded-lg overflow-hidden flex-shrink-0">
            {currentDigimon.image_url ? (
              <img
                src={currentDigimon.image_url}
                alt={currentDigimon.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div className="w-full h-full bg-gray-600 flex items-center justify-center" style={{display: currentDigimon.image_url ? 'none' : 'flex'}}>
              <span className="text-xs text-gray-400">IMG</span>
            </div>
          </div>
          
          {/* Informações */}
          <div className="flex items-center gap-2 flex-1">
            <button
              onClick={() => onDigimonSelect(currentDigimon)}
              className="text-digimon-purple hover:text-digimon-pink font-medium transition-colors"
            >
              {currentDigimon.name}
            </button>
            <span className={`chip chip-stage bg-gradient-to-r ${getStageColor(currentDigimon.stage)}`}>
              {currentDigimon.stage}
            </span>
          </div>
        </div>
        
        {currentDigimon.evolvesTo.length > 0 && (
          <div className="space-y-1">
            {currentDigimon.evolvesTo.map((evoName, index) => (
              <div key={index}>
                {renderEvolutionTree(evoName, depth + 1, newVisited)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const preEvolutions = digimon.evolvesFrom.map(name => 
    digimonMap.get(name.toLowerCase())
  ).filter(Boolean);

  const evolutions = digimon.evolvesTo.map(name => 
    digimonMap.get(name.toLowerCase())
  ).filter(Boolean);

  const renderDigimonCard = (digimon, isPreEvolution = false) => (
    <div
      key={digimon.name}
      onClick={() => onDigimonSelect(digimon)}
      className="bg-gray-700/50 hover:bg-gray-700 rounded-lg p-4 cursor-pointer transition-colors group flex items-center gap-3"
    >
      {/* Avatar com imagem */}
      <div className="w-12 h-12 bg-gray-600 rounded-lg overflow-hidden flex-shrink-0">
        {digimon.image_url ? (
          <img
            src={digimon.image_url}
            alt={digimon.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className="w-full h-full bg-gray-600 flex items-center justify-center" style={{display: digimon.image_url ? 'none' : 'flex'}}>
          <span className="text-xs text-gray-400">IMG</span>
        </div>
      </div>
      
      {/* Informações */}
      <div className="flex-1 min-w-0">
        <h3 className={`font-medium text-white group-hover:${isPreEvolution ? 'text-blue-400' : 'text-purple-400'} transition-colors truncate`}>
          {digimon.name}
        </h3>
        <p className="text-sm text-gray-400">#{digimon.number}</p>
        <div className="flex gap-1 mt-1">
          <span className={`chip chip-stage bg-gradient-to-r ${getStageColor(digimon.stage)}`}>
            {digimon.stage}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm">
        <button
          onClick={onBackToList}
          className="text-digimon-purple hover:text-digimon-pink transition-colors"
        >
          ← Todos
        </button>
        <span className="text-gray-400">/</span>
        <span className="text-white font-medium">{digimon.name}</span>
      </nav>

      {/* Header do Digimon */}
      <div className="bg-gray-800/40 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Imagem */}
          <div className="flex-shrink-0">
            {digimon.image_url ? (
              <div className="w-40 h-40 bg-gray-700 rounded-lg overflow-hidden">
                <img
                  src={digimon.image_url}
                  alt={digimon.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="w-full h-full bg-gray-600 flex items-center justify-center hidden">
                  <span className="text-gray-400 text-sm">Sem imagem</span>
                </div>
              </div>
            ) : (
              <div className="w-40 h-40 bg-gray-700 rounded-lg flex items-center justify-center">
                <span className="text-gray-400 text-sm">Sem imagem</span>
              </div>
            )}
          </div>

          {/* Informações */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-white mb-2">
              {digimon.name}
            </h1>
            <p className="text-gray-400 mb-4">#{digimon.number}</p>
            
            <div className="flex flex-wrap gap-3 mb-6">
              <span className={`chip chip-stage bg-gradient-to-r ${getStageColor(digimon.stage)}`}>
                {digimon.stage}
              </span>
              <span className={`chip chip-attribute bg-gradient-to-r ${getAttributeColor(digimon.attribute)}`}>
                {digimon.attribute}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Evoluções */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pré-evoluções */}
        <div className="bg-gray-800/40 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-blue-400">⬅️</span>
            Evolui de
          </h2>
          
          {preEvolutions.length > 0 ? (
            <div className="space-y-3">
              {preEvolutions.map((preEvo) => renderDigimonCard(preEvo, true))}
            </div>
          ) : (
            <p className="text-gray-400 italic">Este Digimon não evolui de nenhum outro.</p>
          )}
        </div>

        {/* Evoluções */}
        <div className="bg-gray-800/40 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-purple-400">➡️</span>
            Evolui para
          </h2>
          
          {evolutions.length > 0 ? (
            <div className="space-y-3">
              {evolutions.map((evo) => renderDigimonCard(evo, false))}
            </div>
          ) : (
            <p className="text-gray-400 italic">Este Digimon não evolui para nenhum outro.</p>
          )}
        </div>
      </div>

      {/* Árvore de evoluções */}
      {evolutions.length > 0 && (
        <div className="bg-gray-800/40 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="text-green-400">🌳</span>
            Árvore de Evoluções
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            Mostrando evoluções recursivas (máximo {maxDepth} níveis)
          </p>
          
          <div className="space-y-2">
            {evolutions.map((evo) => (
              <div key={evo.name}>
                {renderEvolutionTree(evo.name, 0, new Set([digimon.name.toLowerCase()]))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DigimonDetail;
