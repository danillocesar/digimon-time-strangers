// Script melhorado para extrair dados do Excel e gerar data.js limpo
// Execute com: node extrair-excel-limpo.cjs

const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

// Função para limpar texto de evolução
function cleanEvolutionText(text) {
  if (!text) return '';
  
  // Remover URLs completas
  text = text.replace(/https?:\/\/[^\s]+/g, '');
  
  // Remover partes de URLs quebradas
  text = text.replace(/humulos\.com[^\s]*/g, '');
  text = text.replace(/digimon[^\s]*/g, '');
  text = text.replace(/images[^\s]*/g, '');
  text = text.replace(/art[^\s]*/g, '');
  text = text.replace(/ts[^\s]*/g, '');
  text = text.replace(/ui_chara_icon_\d+\.jpg[^\s]*/g, '');
  
  return text.trim();
}

// Função para extrair URL de imagem
function extractImageUrl(text) {
  if (!text) return '';
  
  // Se for uma fórmula, extrair a URL
  if (text.startsWith('=')) {
    const urlMatch = text.match(/https?:\/\/[^\s"']+/);
    if (urlMatch) {
      return urlMatch[0];
    }
  }
  
  // Se for uma URL direta
  if (text.startsWith('http')) {
    return text;
  }
  
  return '';
}

// Função para processar dados do Excel
function processExcelData(rawData, fileName) {
  const headers = rawData[0] || [];
  const dataRows = rawData.slice(1);

  const nameIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('name'));
  const numberIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('number'));
  const stageIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('stage'));
  const attributeIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('attribute'));

  // Buscar coluna de imagem
  let imageIndex = headers.findIndex(h => {
    const header = h ? h.toString().toLowerCase() : '';
    return header.includes('image') ||
           header.includes('img') ||
           header.includes('url') ||
           header.includes('foto') ||
           header.includes('picture') ||
           header.includes('link');
  });

  // Se não encontrou por nome, usar coluna B (índice 1)
  if (imageIndex === -1) {
    imageIndex = 1; // Coluna B
  }

  const evolutionStartIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('evolution'));

  console.log('Índices encontrados:', {
    name: nameIndex,
    number: numberIndex,
    stage: stageIndex,
    attribute: attributeIndex,
    image: imageIndex,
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
    const imageUrl = extractImageUrl(row[imageIndex] ? row[imageIndex].toString().trim() : '');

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

    // Processar colunas de evolução
    for (let i = evolutionStartIndex; i < row.length; i++) {
      const cellValue = row[i];
      if (!cellValue) continue;

      const evolutionText = cellValue.toString().trim();
      if (!evolutionText || evolutionText === '-' || evolutionText === '—' || 
          evolutionText.toLowerCase() === 'n/a' || evolutionText.toLowerCase() === 'na' ||
          evolutionText.toLowerCase() === 'none' || evolutionText.toLowerCase() === 'null' ||
          evolutionText === '0') continue;

      // Limpar texto de evolução
      const cleanText = cleanEvolutionText(evolutionText);
      if (!cleanText) continue;

      // Separar múltiplos nomes
      const evolutionNames = cleanText
        .split(/[/,;+&]|ou/gi)
        .map(name => name.trim())
        .filter(name => name && name !== '-' && name !== '—' && 
                       name.toLowerCase() !== 'n/a' && name.toLowerCase() !== 'na' &&
                       name.toLowerCase() !== 'none' && name.toLowerCase() !== 'null' &&
                       name !== '0' && name.length > 1);

      evolutionNames.forEach(evoName => {
        if (evoName.toLowerCase() !== name.toLowerCase()) { // Não criar auto-evolução
          digimon.evolvesTo.push(evoName);
        }
      });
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
    console.log('🚀 Extraindo dados do Excel para data.js (versão limpa)...');
    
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
    const jsonPath = path.join(__dirname, 'data-extracted-clean.json');
    fs.writeFileSync(jsonPath, JSON.stringify(processedData, null, 2));
    console.log('📄 Backup JSON salvo em:', jsonPath);

    // Mostrar alguns exemplos
    console.log('\n📋 PRIMEIROS 5 DIGIMON:');
    processedData.digimons.slice(0, 5).forEach(digimon => {
      console.log(`• ${digimon.name} (#${digimon.number}) - ${digimon.stage} - ${digimon.attribute}`);
      console.log(`  Evolui para: ${digimon.evolvesTo.join(', ') || 'Nenhuma'}`);
      console.log(`  Evolui de: ${digimon.evolvesFrom.join(', ') || 'Nenhuma'}`);
      console.log(`  Imagem: ${digimon.image_url || 'Sem imagem'}`);
      console.log('');
    });

  } catch (error) {
    console.error('❌ Erro ao processar Excel:', error.message);
  }
}

// Executar script
main().catch(console.error);
