// Script final para extrair dados do Excel e gerar data.js
// Execute com: node extrair-excel-final.cjs

const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

// Função para processar dados do Excel
function processExcelData(rawData, fileName) {
  const headers = rawData[0] || [];
  const dataRows = rawData.slice(1);

  // Índices baseados na inspeção
  const numberIndex = 0;    // "Number"
  const imageIndex = 1;     // URLs de imagem
  const nameIndex = 2;      // "Name"
  const stageIndex = 3;     // "Stage"
  const attributeIndex = 4; // "Attribute"
  const evolutionStartIndex = 5; // "Evolutions"

  console.log('Índices configurados:', {
    number: numberIndex,
    image: imageIndex,
    name: nameIndex,
    stage: stageIndex,
    attribute: attributeIndex,
    evolution: evolutionStartIndex
  });

  const digimons = [];
  const digimonMap = new Map();

  // Primeira passagem: criar todos os digimons
  dataRows.forEach((row, index) => {
    if (!row[nameIndex]) return;

    const name = row[nameIndex].toString().trim();
    if (!name) return;

    // Extrair URL da imagem
    const imageUrl = row[imageIndex] ? row[imageIndex].toString().trim() : '';

    const digimon = {
      name,
      number: row[numberIndex] ? row[numberIndex].toString().trim() : String(index + 1).padStart(3, '0'),
      stage: row[stageIndex] ? row[stageIndex].toString().trim() : 'Unknown',
      attribute: row[attributeIndex] ? row[attributeIndex].toString().trim() : 'Unknown',
      image_url: imageUrl,
      evolvesTo: [],
      evolvesFrom: []
    };

    digimons.push(digimon);
    digimonMap.set(name.toLowerCase(), digimon);
  });

  // Segunda passagem: processar evoluções
  dataRows.forEach((row, index) => {
    if (!row[nameIndex]) return;

    const name = row[nameIndex].toString().trim();
    if (!name) return;

    const digimon = digimonMap.get(name.toLowerCase());
    if (!digimon) return;

    // Processar colunas de evolução (a partir da coluna 5)
    for (let i = evolutionStartIndex; i < row.length; i++) {
      const cellValue = row[i];
      if (!cellValue) continue;

      const evolutionText = cellValue.toString().trim();
      
      // Pular URLs e valores vazios
      if (!evolutionText || evolutionText === '-' || evolutionText === '—' || 
          evolutionText.toLowerCase() === 'n/a' || evolutionText.toLowerCase() === 'na' ||
          evolutionText.toLowerCase() === 'none' || evolutionText.toLowerCase() === 'null' ||
          evolutionText === '0' || evolutionText.startsWith('http')) continue;

      // Adicionar como evolução
      if (evolutionText.toLowerCase() !== name.toLowerCase()) { // Não criar auto-evolução
        digimon.evolvesTo.push(evolutionText);
      }
    }
  });

  // Terceira passagem: criar grafo reverso (evolvesFrom)
  digimons.forEach(digimon => {
    digimon.evolvesTo.forEach(evoName => {
      const targetDigimon = digimonMap.get(evoName.toLowerCase());
      if (targetDigimon && !targetDigimon.evolvesFrom.includes(digimon.name)) {
        targetDigimon.evolvesFrom.push(digimon.name);
      }
    });
  });

  console.log('Digimons processados:', digimons.length);
  console.log('Digimons com imagem:', digimons.filter(d => d.image_url).length);

  return {
    meta: {
      source_file: fileName,
      sheet: "Digimon",
      generated_at: new Date().toISOString()
    },
    digimons
  };
}

// Função principal
async function main() {
  try {
    console.log('🚀 Extraindo dados do Excel para data.js (versão final)...');
    
    // Ler o arquivo Excel
    const excelPath = path.join(__dirname, 'src', 'assets', 'digimons.xlsx');
    
    if (!fs.existsSync(excelPath)) {
      console.error('❌ Arquivo Excel não encontrado:', excelPath);
      return;
    }

    console.log('📊 Lendo arquivo Excel:', excelPath);
    const workbook = XLSX.readFile(excelPath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    console.log('📋 Planilha encontrada:', sheetName);
    console.log('📊 Total de linhas:', rawData.length);

    // Processar dados
    const processedData = processExcelData(rawData, 'digimons.xlsx');

    // Gerar arquivo data.js
    const dataJsContent = `// Dados dos Digimon extraídos do Excel
// Gerado automaticamente em ${new Date().toISOString()}

export const DIGIMON_DATA = ${JSON.stringify(processedData, null, 2)};

export default DIGIMON_DATA;
`;

    // Salvar arquivo data.js
    const dataJsPath = path.join(__dirname, 'src', 'data.js');
    fs.writeFileSync(dataJsPath, dataJsContent);

    console.log('✅ Arquivo data.js gerado com sucesso!');
    console.log('📁 Localização:', dataJsPath);
    console.log('📊 Total de Digimon:', processedData.digimons.length);
    console.log('🖼️ Digimons com imagem:', processedData.digimons.filter(d => d.image_url).length);

    // Salvar também como JSON para backup
    const jsonPath = path.join(__dirname, 'data-extracted-final.json');
    fs.writeFileSync(jsonPath, JSON.stringify(processedData, null, 2));
    console.log('📄 Backup JSON salvo em:', jsonPath);

    // Mostrar alguns exemplos
    console.log('\n📋 PRIMEIROS 5 DIGIMON:');
    processedData.digimons.slice(0, 5).forEach(digimon => {
      console.log(`• ${digimon.name} (#${digimon.number}) - ${digimon.stage} - ${digimon.attribute}`);
      console.log(`  Evolui para: ${digimon.evolvesTo.join(', ') || 'Nenhuma'}`);
      console.log(`  Evolui de: ${digimon.evolvesFrom.join(', ') || 'Nenhuma'}`);
      console.log(`  Imagem: ${digimon.image_url ? 'Sim' : 'Não'}`);
      console.log('');
    });

    // Estatísticas finais
    const stats = {
      total: processedData.digimons.length,
      withImages: processedData.digimons.filter(d => d.image_url).length,
      withEvolutions: processedData.digimons.filter(d => d.evolvesTo.length > 0).length,
      withPreEvolutions: processedData.digimons.filter(d => d.evolvesFrom.length > 0).length
    };

    console.log('📊 ESTATÍSTICAS FINAIS:');
    console.log(`Total de Digimon: ${stats.total}`);
    console.log(`Com imagens: ${stats.withImages} (${((stats.withImages/stats.total)*100).toFixed(1)}%)`);
    console.log(`Com evoluções: ${stats.withEvolutions} (${((stats.withEvolutions/stats.total)*100).toFixed(1)}%)`);
    console.log(`Com pré-evoluções: ${stats.withPreEvolutions} (${((stats.withPreEvolutions/stats.total)*100).toFixed(1)}%)`);

  } catch (error) {
    console.error('❌ Erro ao processar Excel:', error.message);
  }
}

// Executar script
main().catch(console.error);
