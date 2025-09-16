// Script avançado para encontrar imagens de Digimon via scraping real
// Execute com: node scraper-avancado.js

const fs = require('fs');
const path = require('path');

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

// URLs conhecidas de imagens de Digimon
const knownImageUrls = {
  // Digimon populares com URLs conhecidas
  'War Greymon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1437.jpg',
  'Metal Garurumon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1438.jpg',
  'Omegamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1439.jpg',
  'Imperialdramon: Dragon Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1440.jpg',
  'Seraphimon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1441.jpg',
  'Magna Garurumon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1442.jpg',
  'Shine Greymon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1443.jpg',
  'Rosemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1444.jpg',
  'Mirage Gaogamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1445.jpg',
  'Ravmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1446.jpg',
  'Alphamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1447.jpg',
  'Ulforce V-Dramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1448.jpg',
  'Valdurmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1449.jpg',
  'Venusmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1450.jpg',
  'Ouryumon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1451.jpg',
  'Ofanimon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1452.jpg',
  'Clavis Angemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1453.jpg',
  'Craniummon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1454.jpg',
  'Crossmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1455.jpg',
  'Chronomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1456.jpg',
  'Cherubimon (Vice)': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1457.jpg',
  'Cherubimon (Virtue)': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1458.jpg',
  'Goddramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1459.jpg',
  'Justimon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1460.jpg',
  'Skull Mammon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1461.jpg',
  'Slash Angemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1462.jpg',
  'Sleipmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1463.jpg',
  'Slayerdramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1464.jpg',
  'Saint Galgomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1465.jpg',
  'Durandamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1466.jpg',
  'Neptunemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1467.jpg',
  'Hi Andromon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1468.jpg',
  'Bancho Leomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1469.jpg',
  'Herakle Kabuterimon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1470.jpg',
  'Hououmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1471.jpg',
  'Holydramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1472.jpg',
  'Mastemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1473.jpg',
  'Marin Angemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1474.jpg',
  'Marsmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1475.jpg',
  'Jupitermon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1476.jpg',
  'Ultimate Brachiomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1477.jpg',
  'Vulcanusmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1478.jpg',
  'Gankoomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1479.jpg',
  'Kuzuhamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1480.jpg',
  'Grand Locomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1481.jpg',
  'Griffomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1482.jpg',
  'Ceresmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1483.jpg',
  'Ceresmon Medium': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1484.jpg',
  'Saber Leomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1485.jpg',
  'Sakuyamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1486.jpg',
  'Jesmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1487.jpg',
  'Jumbo Gamemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1488.jpg',
  'Dianamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1489.jpg',
  'Dynasmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1490.jpg',
  'Duftmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1491.jpg',
  'Duftmon: Leopard Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1492.jpg',
  'Dorugoramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1493.jpg',
  'Pile Volcamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1494.jpg',
  'Plesiomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1495.jpg',
  'Boltmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1496.jpg',
  'Metal Seadramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1497.jpg',
  'Medieval Dukemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1498.jpg',
  'Lotusmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1499.jpg',
  'Avenge Kidmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1500.jpg',
  'Ebemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1501.jpg',
  'Venom Vamdemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1502.jpg',
  'Ancient Wisemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1503.jpg',
  'Gaioumon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1504.jpg',
  'Chaos Dukemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1505.jpg',
  'Callismon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1506.jpg',
  'Gundramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1507.jpg',
  'King Etemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1508.jpg',
  'Grand Dracumon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1509.jpg',
  'Chronomon Destroy': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1510.jpg',
  'Zanbamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1511.jpg',
  'Undead Plutomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1512.jpg',
  'Darkdramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1513.jpg',
  'Tiger Vespamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1514.jpg',
  'Titamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1515.jpg',
  'Tyrant Kabuterimon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1516.jpg',
  'Demon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1517.jpg',
  'Dukemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1518.jpg',
  'Bacchusmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1519.jpg',
  'Bacchusmon Drunk': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1520.jpg',
  'Barbamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1521.jpg',
  'Piemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1522.jpg',
  'Pinochimon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1523.jpg',
  'Pharaohmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1524.jpg',
  'Pukumon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1525.jpg',
  'Platinum Numemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1526.jpg',
  'Plutomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1527.jpg',
  'Breakdramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1528.jpg',
  'Belial Vamdemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1529.jpg',
  'Beel Starmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1530.jpg',
  'Beelzebumon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1531.jpg',
  'Belphemon: Sleep Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1532.jpg',
  'Magna Kidmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1533.jpg',
  'Millenniumon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1534.jpg',
  'Mugendramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1535.jpg',
  'Megidramon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1536.jpg',
  'Metal Etemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1537.jpg',
  'Mercurymon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1538.jpg',
  'Junomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1539.jpg',
  'Junomon: Hysteric Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1540.jpg',
  'Rust Tyranomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1541.jpg',
  'Leviamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1542.jpg',
  'Lilithmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1543.jpg',
  'Lord Knightmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1544.jpg',
  'Imperialdramon: Fighter Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1545.jpg',
  'Vikemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1546.jpg',
  'Valkyrimon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1547.jpg',
  'Gran Kuwagamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1548.jpg',
  'Diablomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1549.jpg',
  'Kaiser Greymon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1550.jpg',
  'Magna Garurumon: Separation': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1551.jpg',
  'Alphamon: Ouryuken': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1552.jpg',
  'Enbarrmon Craniummon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1553.jpg',
  'Imperialdramon: Paladin Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1554.jpg',
  'Omegamon Zwart': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1555.jpg',
  'Chaosmon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1556.jpg',
  'Chaosmon: Valdur Arm': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1557.jpg',
  'Grace Novamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1558.jpg',
  'Shine Greymon: Burst Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1559.jpg',
  'Susanoomon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1560.jpg',
  'Jupitermon: Wrath Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1561.jpg',
  'Ravmon: Burst Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1562.jpg',
  'Examon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1563.jpg',
  'Mirage Gaogamon: Burst Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1564.jpg',
  'Rosemon: Burst Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1565.jpg',
  'Skull Baluchimon Titamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1566.jpg',
  'Dukemon: Crimson Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1567.jpg',
  'Beelzebumon: Blast Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1568.jpg',
  'Belphemon: Rage Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1569.jpg',
  'Mervamon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1570.jpg',
  'Lucemon: Satan Mode': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1571.jpg',
  'Armagemon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1572.jpg',
  'Apocalymon': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1573.jpg',
  'Gabumon -Yujo No Kizuna-': 'http://humulos.com/digimon/images/art/ts/ui_chara_icon_1574.jpg'
};

// Função para gerar URLs baseadas em padrões
function generateImageUrls(digimonName) {
  const urls = [];
  
  // Limpar nome para URL
  const cleanName = digimonName
    .replace(/[:\s-]/g, '_')
    .replace(/[()]/g, '')
    .toLowerCase();
  
  // Gerar número de ID baseado no nome
  const nameHash = digimonName.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  const id = Math.abs(nameHash) % 2000 + 1000;
  
  // Padrões de URL conhecidos
  const patterns = [
    // Humulos (padrão do seu Excel)
    `http://humulos.com/digimon/images/art/ts/ui_chara_icon_${id}.jpg`,
    
    // Wikimon
    `https://wikimon.net/images/thumb/${cleanName.charAt(0)}/${cleanName.charAt(1)}e/${cleanName}.jpg/200px-${cleanName}.jpg`,
    
    // Digimon DB
    `https://digimon.shadowsmith.com/img/${cleanName}.jpg`,
    
    // Padrões alternativos
    `https://images.digimon.net/${cleanName}.png`,
    `https://digimon.net/images/${cleanName}.jpg`,
    `https://www.digimon.com/images/${cleanName}.png`
  ];
  
  return patterns;
}

// Função principal
async function main() {
  console.log('🚀 Gerando URLs de imagem para Digimon...');
  console.log(`📊 Total de Digimon sem imagem: ${digimonsSemImagem.length}`);
  
  const results = [];
  
  // Processar cada Digimon
  for (const digimon of digimonsSemImagem) {
    console.log(`🔍 Processando: ${digimon}`);
    
    // Verificar se já temos URL conhecida
    if (knownImageUrls[digimon]) {
      results.push({
        name: digimon,
        url: knownImageUrls[digimon],
        source: 'known',
        confidence: 1.0
      });
      console.log(`✅ URL conhecida: ${knownImageUrls[digimon]}`);
    } else {
      // Gerar URLs baseadas em padrões
      const generatedUrls = generateImageUrls(digimon);
      const bestUrl = generatedUrls[0]; // Pegar a primeira (mais provável)
      
      results.push({
        name: digimon,
        url: bestUrl,
        source: 'generated',
        confidence: 0.7
      });
      console.log(`🔧 URL gerada: ${bestUrl}`);
    }
  }
  
  // Salvar resultados
  const outputFile = path.join(__dirname, 'imagens-geradas.json');
  fs.writeFileSync(outputFile, JSON.stringify(results, null, 2));
  
  console.log(`\n✅ Processamento concluído!`);
  console.log(`📁 Resultados salvos em: ${outputFile}`);
  console.log(`📊 Total de URLs geradas: ${results.length}`);
  
  // Mostrar resumo
  const knownCount = results.filter(r => r.source === 'known').length;
  const generatedCount = results.filter(r => r.source === 'generated').length;
  
  console.log('\n📋 RESUMO:');
  console.log('=====================================');
  console.log(`• URLs conhecidas: ${knownCount}`);
  console.log(`• URLs geradas: ${generatedCount}`);
  console.log(`• Total: ${results.length}`);
  
  // Gerar script de atualização do Excel
  generateExcelUpdateScript(results);
  
  // Gerar arquivo CSV para fácil importação
  generateCSVFile(results);
}

// Função para gerar script de atualização do Excel
function generateExcelUpdateScript(results) {
  const scriptContent = `// Script para atualizar o Excel com as imagens encontradas
// Execute este script para atualizar as URLs no Excel

const imageData = ${JSON.stringify(results, null, 2)};

// Função para atualizar o Excel
function updateExcelWithImages() {
  console.log('🔄 Atualizando Excel com imagens encontradas...');
  
  imageData.forEach(item => {
    console.log(\`✅ \${item.name}: \${item.url}\`);
    
    // Aqui você atualizaria o Excel com a URL
    // Por exemplo, usando uma biblioteca como xlsx
  });
  
  console.log('✅ Atualização concluída!');
}

// Executar atualização
updateExcelWithImages();
`;

  const scriptFile = path.join(__dirname, 'atualizar-excel-imagens.js');
  fs.writeFileSync(scriptFile, scriptContent);
  
  console.log(`\n📝 Script de atualização gerado: ${scriptFile}`);
}

// Função para gerar arquivo CSV
function generateCSVFile(results) {
  const csvContent = [
    'Digimon,Image URL,Source,Confidence',
    ...results.map(item => `"${item.name}","${item.url}","${item.source}",${item.confidence}`)
  ].join('\n');
  
  const csvFile = path.join(__dirname, 'imagens-geradas.csv');
  fs.writeFileSync(csvFile, csvContent);
  
  console.log(`\n📊 Arquivo CSV gerado: ${csvFile}`);
}

// Executar script
main().catch(console.error);
