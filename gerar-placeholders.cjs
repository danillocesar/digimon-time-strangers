// Script para gerar imagens placeholder para Digimon
// Execute com: node gerar-placeholders.cjs

const fs = require('fs');
const path = require('path');

// Criar pasta de imagens se não existir
const imagesDir = path.join(__dirname, 'imagens');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir);
}

// Lista de Digimon sem imagem (do seu console)
const digimonsSemImagem = [
  'Aegiochusmon', 'Aegiochusmon: Green', 'Aegiochusmon: Dark', 'Aegiochusmon: Blue', 'Aegiochusmon: Holy',
  'Apollomon', 'Alphamon', 'Ulforce V-Dramon', 'Valdurmon', 'Venusmon', 'War Greymon', 'Ouryumon',
  'Ofanimon', 'Clavis Angemon', 'Craniummon', 'Crossmon', 'Chronomon', 'Cherubimon (Vice)',
  'Cherubimon (Virtue)', 'Goddramon', 'Shine Greymon', 'Justimon', 'Skull Mammon', 'Slash Angemon',
  'Sleipmon', 'Slayerdramon', 'Seraphimon', 'Saint Galgomon', 'Durandamon', 'Neptunemon',
  'Hi Andromon', 'Bancho Leomon', 'Herakle Kabuterimon', 'Hououmon', 'Holydramon', 'Mastemon',
  'Marin Angemon', 'Marsmon', 'Jupitermon', 'Ravmon', 'Ultimate Brachiomon', 'Vulcanusmon',
  'Gankoomon', 'Kuzuhamon', 'Grand Locomon', 'Griffomon', 'Ceresmon', 'Ceresmon Medium',
  'Saber Leomon', 'Sakuyamon', 'Jesmon', 'Jumbo Gamemon', 'Dianamon', 'Dynasmon', 'Duftmon',
  'Duftmon: Leopard Mode', 'Dorugoramon', 'Pile Volcamon', 'Plesiomon', 'Boltmon', 'Mirage Gaogamon',
  'Metal Garurumon', 'Metal Seadramon', 'Medieval Dukemon', 'Rosemon', 'Lotusmon', 'Avenge Kidmon',
  'Ebemon', 'Venom Vamdemon', 'Ancient Wisemon', 'Gaioumon', 'Chaos Dukemon', 'Callismon',
  'Gundramon', 'King Etemon', 'Grand Dracumon', 'Chronomon Destroy', 'Zanbamon', 'Undead Plutomon',
  'Darkdramon', 'Tiger Vespamon', 'Titamon', 'Tyrant Kabuterimon', 'Demon', 'Dukemon', 'Bacchusmon',
  'Bacchusmon Drunk', 'Barbamon', 'Piemon', 'Pinochimon', 'Pharaohmon', 'Pukumon',
  'Platinum Numemon', 'Plutomon', 'Breakdramon', 'Belial Vamdemon', 'Beel Starmon', 'Beelzebumon',
  'Belphemon: Sleep Mode', 'Magna Kidmon', 'Millenniumon', 'Mugendramon', 'Megidramon', 'Metal Etemon',
  'Mercurymon', 'Junomon', 'Junomon: Hysteric Mode', 'Rust Tyranomon', 'Leviamon', 'Lilithmon',
  'Lord Knightmon', 'Imperialdramon: Dragon Mode', 'Imperialdramon: Fighter Mode', 'Vikemon',
  'Valkyrimon', 'Gran Kuwagamon', 'Diablomon', 'Kaiser Greymon', 'Magna Garurumon',
  'Magna Garurumon: Separation', 'Alphamon: Ouryuken', 'Enbarrmon Craniummon',
  'Imperialdramon: Paladin Mode', 'Omegamon Zwart', 'Chaosmon', 'Chaosmon: Valdur Arm',
  'Grace Novamon', 'Shine Greymon: Burst Mode', 'Susanoomon', 'Jupitermon: Wrath Mode',
  'Ravmon: Burst Mode', 'Examon', 'Mirage Gaogamon: Burst Mode', 'Rosemon: Burst Mode',
  'Skull Baluchimon Titamon', 'Dukemon: Crimson Mode', 'Beelzebumon: Blast Mode',
  'Belphemon: Rage Mode', 'Mervamon', 'Lucemon: Satan Mode', 'Armagemon', 'Apocalymon',
  'Gabumon -Yujo No Kizuna-'
];

// Função para limpar nome do arquivo
function cleanFileName(name) {
  return name
    .replace(/[:\s-]/g, '_')
    .replace(/[()]/g, '')
    .replace(/[^a-zA-Z0-9_]/g, '')
    .toLowerCase();
}

// Função para gerar SVG placeholder
function generatePlaceholderSVG(name, index) {
  const colors = [
    '#6366f1', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'
  ];
  const color = colors[index % colors.length];
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad${index}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${color}80;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background -->
  <rect width="200" height="200" fill="url(#grad${index})" rx="20"/>
  
  <!-- Border -->
  <rect x="5" y="5" width="190" height="190" fill="none" stroke="#ffffff" stroke-width="3" rx="15"/>
  
  <!-- Icon -->
  <circle cx="100" cy="80" r="30" fill="#ffffff" opacity="0.3"/>
  <polygon points="100,60 110,80 100,100 90,80" fill="#ffffff" opacity="0.6"/>
  
  <!-- Text -->
  <text x="100" y="140" font-family="Arial, sans-serif" font-size="12" font-weight="bold" 
        text-anchor="middle" fill="#ffffff" opacity="0.8">
    ${name.length > 15 ? name.substring(0, 15) + '...' : name}
  </text>
  
  <!-- Decorative elements -->
  <circle cx="50" cy="50" r="5" fill="#ffffff" opacity="0.2"/>
  <circle cx="150" cy="50" r="5" fill="#ffffff" opacity="0.2"/>
  <circle cx="50" cy="150" r="5" fill="#ffffff" opacity="0.2"/>
  <circle cx="150" cy="150" r="5" fill="#ffffff" opacity="0.2"/>
</svg>`;
}

// Função principal
async function main() {
  console.log('🚀 Gerando imagens placeholder para Digimon...');
  console.log(`📊 Total de Digimon: ${digimonsSemImagem.length}`);
  console.log(`📁 Pasta de destino: ${imagesDir}`);
  
  let successCount = 0;
  let errorCount = 0;
  
  // Gerar placeholder para cada Digimon
  for (let i = 0; i < digimonsSemImagem.length; i++) {
    const digimon = digimonsSemImagem[i];
    const cleanName = cleanFileName(digimon);
    const filename = path.join(imagesDir, `${cleanName}.svg`);
    
    try {
      console.log(`\n🔍 Gerando ${i + 1}/${digimonsSemImagem.length}: ${digimon}`);
      
      const svgContent = generatePlaceholderSVG(digimon, i);
      fs.writeFileSync(filename, svgContent);
      
      console.log(`✅ Gerado: ${path.basename(filename)}`);
      successCount++;
      
    } catch (error) {
      console.error(`❌ Erro ao gerar ${digimon}: ${error.message}`);
      errorCount++;
    }
  }
  
  // Resumo final
  console.log('\n📋 RESUMO DA GERAÇÃO:');
  console.log('=====================================');
  console.log(`✅ Placeholders gerados: ${successCount}`);
  console.log(`❌ Erros na geração: ${errorCount}`);
  console.log(`📊 Total processado: ${digimonsSemImagem.length}`);
  console.log(`📁 Pasta: ${imagesDir}`);
  
  // Listar arquivos gerados
  const generatedFiles = fs.readdirSync(imagesDir);
  console.log(`\n📁 Arquivos na pasta imagens: ${generatedFiles.length}`);
  
  if (generatedFiles.length > 0) {
    console.log('\n📋 PRIMEIROS 10 ARQUIVOS:');
    generatedFiles.slice(0, 10).forEach(file => {
      console.log(`   • ${file}`);
    });
    
    if (generatedFiles.length > 10) {
      console.log(`   ... e mais ${generatedFiles.length - 10} arquivos`);
    }
  }
  
  // Salvar log de geração
  const logFile = path.join(__dirname, 'placeholder-log.json');
  const logData = {
    timestamp: new Date().toISOString(),
    totalDigimons: digimonsSemImagem.length,
    successCount: successCount,
    errorCount: errorCount,
    generatedFiles: generatedFiles,
    digimons: digimonsSemImagem
  };
  
  fs.writeFileSync(logFile, JSON.stringify(logData, null, 2));
  console.log(`\n📝 Log salvo em: ${logFile}`);
  
  // Gerar arquivo de mapeamento
  const mappingFile = path.join(__dirname, 'imagem-mapping.json');
  const mapping = {};
  
  digimonsSemImagem.forEach((digimon, index) => {
    const cleanName = cleanFileName(digimon);
    mapping[digimon] = `./imagens/${cleanName}.svg`;
  });
  
  fs.writeFileSync(mappingFile, JSON.stringify(mapping, null, 2));
  console.log(`\n📝 Mapeamento salvo em: ${mappingFile}`);
  
  console.log('\n🎉 Geração de placeholders concluída!');
  console.log('\n💡 Dica: Use os arquivos SVG gerados como imagens locais no app!');
}

// Executar script
main().catch(console.error);
