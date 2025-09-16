const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

console.log('🔍 Extraindo dados do Excel...');

try {
  // Ler o arquivo Excel
  const workbook = XLSX.readFile('./src/assets/digimons.xlsx');
  
  // Pegar a primeira planilha
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  
  console.log(`📊 Planilha encontrada: ${sheetName}`);
  
  // Converter para JSON
  const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  
  console.log(`📋 Total de linhas: ${jsonData.length}`);
  console.log('📋 Cabeçalhos:', jsonData[0]);
  
  // Processar dados
  const headers = jsonData[0] || [];
  const dataRows = jsonData.slice(1);
  
  // Encontrar índices das colunas
  const nameIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('name'));
  const numberIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('number'));
  const stageIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('stage'));
  const attributeIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('attribute'));
  const imageIndex = 1; // Coluna B
  
  console.log('🔍 Índices encontrados:', {
    name: nameIndex,
    number: numberIndex,
    stage: stageIndex,
    attribute: attributeIndex,
    image: imageIndex
  });
  
  const digimons = [];
  const digimonMap = new Map();
  
  // Primeira passagem: criar todos os digimons
  dataRows.forEach((row, index) => {
    if (!row[nameIndex]) return;
    
    const name = row[nameIndex].toString().trim();
    if (!name) return;
    
    // Extrair URL da imagem da coluna B
    let imageUrl = '';
    if (imageIndex >= 0 && row[imageIndex]) {
      const imageValue = row[imageIndex].toString().trim();
      
      // Extrair URL de fórmulas =@IMAGE("URL")
      let extractedUrl = imageValue;
      const imageFormulaMatch = imageValue.match(/=@IMAGE\("([^"]+)"\)/i);
      if (imageFormulaMatch) {
        extractedUrl = imageFormulaMatch[1];
        console.log(`✅ Imagem extraída para ${name}: ${extractedUrl}`);
      } else if (imageValue.startsWith('http')) {
        extractedUrl = imageValue;
        console.log(`✅ URL direta para ${name}: ${extractedUrl}`);
      } else {
        console.log(`❌ URL não encontrada para ${name}: "${imageValue}"`);
      }
      
      if (extractedUrl && extractedUrl.startsWith('http')) {
        imageUrl = extractedUrl;
      }
    }
    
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
  
  // Segunda passagem: processar evoluções (assumindo que começam na coluna 5)
  const evolutionStartIndex = 5;
  dataRows.forEach((row, index) => {
    if (!row[nameIndex]) return;
    
    const name = row[nameIndex].toString().trim();
    const digimon = digimonMap.get(name.toLowerCase());
    if (!digimon) return;
    
    // Processar colunas de evolução
    for (let i = evolutionStartIndex; i < row.length; i++) {
      const evolution = row[i];
      if (!evolution) continue;
      
      const evolutionStr = evolution.toString().trim();
      if (!evolutionStr || 
          ['-', '—', 'n/a', 'na', 'none', 'null', '0'].includes(evolutionStr.toLowerCase())) {
        continue;
      }
      
      // Separar múltiplos nomes
      const evolutionNames = evolutionStr.split(/[/,;+&]|\s+ou\s+/i)
        .map(name => name.trim())
        .filter(name => name && name !== name.toLowerCase());
      
      evolutionNames.forEach(evoName => {
        if (evoName.toLowerCase() !== name.toLowerCase()) {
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
  
  const result = {
    meta: {
      source_file: "digimons.xlsx",
      sheet: sheetName,
      generated_at: new Date().toISOString()
    },
    digimons
  };
  
  // Salvar JSON
  const jsonPath = './src/data-extracted.json';
  fs.writeFileSync(jsonPath, JSON.stringify(result, null, 2));
  
  console.log('\n🎉 Extração concluída!');
  console.log(`📊 Total de Digimon: ${digimons.length}`);
  console.log(`🖼️ Com imagens: ${digimons.filter(d => d.image_url).length}`);
  console.log(`📁 JSON salvo em: ${jsonPath}`);
  
  // Mostrar alguns exemplos
  console.log('\n📋 Exemplos extraídos:');
  digimons.slice(0, 3).forEach(d => {
    console.log(`- ${d.name} (${d.stage}): ${d.image_url ? '✅' : '❌'} imagem`);
  });
  
} catch (error) {
  console.error('❌ Erro ao processar Excel:', error.message);
}
