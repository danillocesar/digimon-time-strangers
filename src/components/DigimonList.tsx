import { useState, useMemo } from 'react';

const DigimonList = ({ digimons, onDigimonSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDigimons = useMemo(() => {
    if (!searchTerm) return digimons;
    
    return digimons.filter(digimon =>
      digimon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      digimon.stage.toLowerCase().includes(searchTerm.toLowerCase()) ||
      digimon.attribute.toLowerCase().includes(searchTerm.toLowerCase()) ||
      digimon.number.includes(searchTerm)
    );
  }, [digimons, searchTerm]);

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

  return (
    <div className="space-y-6">
      {/* Barra de busca */}
      <div className="relative">
        <input
          type="text"
          placeholder="Buscar Digimon por nome, estágio, atributo ou número..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 pl-12 bg-gray-800/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-digimon-purple focus:border-transparent"
        />
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
        <span>Total: {digimons.length} Digimon</span>
        <span>Filtrados: {filteredDigimons.length}</span>
        <span className="text-green-400">
          🖼️ Com imagens: {digimons.filter(d => d.image_url).length}
        </span>
        {searchTerm && (
          <span className="text-digimon-purple">
            Buscando por: "{searchTerm}"
          </span>
        )}
      </div>

      {/* Grid de cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDigimons.map((digimon) => (
          <div
            key={digimon.name}
            onClick={() => onDigimonSelect(digimon)}
            className="bg-gray-800/40 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 card-hover cursor-pointer group"
          >
            {/* Header do card */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white group-hover:text-digimon-purple transition-colors">
                  {digimon.name}
                </h3>
                <p className="text-sm text-gray-400">#{digimon.number}</p>
              </div>
              {digimon.image_url ? (
                <div className="w-16 h-16 bg-gray-700 rounded-lg overflow-hidden flex-shrink-0 ml-3">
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
                    <span className="text-xs text-gray-400">IMG</span>
                  </div>
                </div>
              ) : (
                <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0 ml-3">
                  <span className="text-xs text-gray-400">IMG</span>
                </div>
              )}
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className={`chip chip-stage bg-gradient-to-r ${getStageColor(digimon.stage)}`}>
                {digimon.stage}
              </span>
              <span className={`chip chip-attribute bg-gradient-to-r ${getAttributeColor(digimon.attribute)}`}>
                {digimon.attribute}
              </span>
            </div>

            {/* Evoluções preview */}
            {digimon.evolvesTo.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs text-gray-400 font-medium">Evolui para:</p>
                <div className="flex flex-wrap gap-1">
                  {digimon.evolvesTo.slice(0, 3).map((evo, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-md"
                    >
                      {evo}
                    </span>
                  ))}
                  {digimon.evolvesTo.length > 3 && (
                    <span className="px-2 py-1 bg-gray-600/50 text-gray-300 text-xs rounded-md">
                      +{digimon.evolvesTo.length - 3}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Pré-evoluções preview */}
            {digimon.evolvesFrom.length > 0 && (
              <div className="space-y-2 mt-3">
                <p className="text-xs text-gray-400 font-medium">Evolui de:</p>
                <div className="flex flex-wrap gap-1">
                  {digimon.evolvesFrom.slice(0, 2).map((preEvo, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-md"
                    >
                      {preEvo}
                    </span>
                  ))}
                  {digimon.evolvesFrom.length > 2 && (
                    <span className="px-2 py-1 bg-gray-600/50 text-gray-300 text-xs rounded-md">
                      +{digimon.evolvesFrom.length - 2}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mensagem quando não há resultados */}
      {filteredDigimons.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-400 mb-2">
            Nenhum Digimon encontrado
          </h3>
          <p className="text-gray-500">
            Tente ajustar os termos de busca
          </p>
        </div>
      )}
    </div>
  );
};

export default DigimonList;
