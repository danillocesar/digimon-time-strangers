// Script para verificar e corrigir URLs de imagem
// Execute com: node verificar-imagens.cjs

const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

// Função para extrair URL de imagem de fórmula
function extractImageUrlFromFormula(text) {
  if (!text) return '';
  
  // Padrões de fórmula com URL
  const patterns = [
    /=@IMAGE\("([^"]+)"\)/,
    /="([^"]+)"/
  ];
  
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }
  
  // Se for uma URL direta
  if (text.startsWith('http')) {
    return text;
  }
  
  return '';
}

// Função principal
async function main() {
  try {
    console.log('🔍 Verificando URLs de imagem no Excel...');
    
    // Ler o arquivo Excel
    const excelPath = path.join(__dirname, 'src', 'assets', 'digimons.xlsx');
    const workbook = XLSX.readFile(excelPath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    const headers = rawData[0] || [];
    const dataRows = rawData.slice(1);

    const nameIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('name'));
    const imageIndex = 1; // Coluna B

    console.log('📊 Verificando coluna de imagem (índice', imageIndex, ')...');

    let imagesFound = 0;
    const imageExamples = [];

    dataRows.forEach((row, index) => {
      if (!row[nameIndex]) return;

      const name = row[nameIndex].toString().trim();
      if (!name) return;

      const imageValue = row[imageIndex] ? row[imageIndex].toString().trim() : '';
      if (imageValue) {
        const imageUrl = extractImageUrlFromFormula(imageValue);
        if (imageUrl) {
          imagesFound++;
          if (imageExamples.length < 10) {
            imageExamples.push({
              name: name,
              original: imageValue.substring(0, 50) + '...',
              extracted: imageUrl
            });
          }
        }
      }
    });

    console.log(`\n📊 RESULTADOS:`);
    console.log(`Total de Digimon: ${dataRows.length}`);
    console.log(`Imagens encontradas: ${imagesFound}`);
    console.log(`Taxa de sucesso: ${((imagesFound / dataRows.length) * 100).toFixed(1)}%`);

    if (imageExamples.length > 0) {
      console.log('\n📋 EXEMPLOS DE IMAGENS ENCONTRADAS:');
      imageExamples.forEach((example, index) => {
        console.log(`${index + 1}. ${example.name}`);
        console.log(`   Original: ${example.original}`);
        console.log(`   Extraída: ${example.extracted}`);
        console.log('');
      });
    }

    // Gerar novo data.js com imagens
    if (imagesFound > 0) {
      console.log('🔄 Gerando novo data.js com imagens...');
      
      const digimons = [];
      const digimonMap = new Map();

      // Processar dados
      dataRows.forEach((row, index) => {
        if (!row[nameIndex]) return;

        const name = row[nameIndex].toString().trim();
        if (!name) return;

        const imageUrl = extractImageUrlFromFormula(row[imageIndex] ? row[imageIndex].toString().trim() : '');

        const digimon = {
          name,
          number: row[0] ? row[0].toString().trim() : String(index + 1).padStart(3, '0'),
          stage: row[3] ? row[3].toString().trim() : 'Unknown',
          attribute: row[4] ? row[4].toString().trim() : 'Unknown',
          image_url: imageUrl,
          evolvesTo: [],
          evolvesFrom: []
        };

        digimons.push(digimon);
        digimonMap.set(name.toLowerCase(), digimon);
      });

      // Processar evoluções (versão simplificada)
      dataRows.forEach((row, index) => {
        if (!row[nameIndex]) return;

        const name = row[nameIndex].toString().trim();
        if (!name) return;

        const digimon = digimonMap.get(name.toLowerCase());
        if (!digimon) return;

        // Processar colunas de evolução (a partir da coluna 5)
        for (let i = 5; i < row.length; i++) {
          const cellValue = row[i];
          if (!cellValue) continue;

          const evolutionText = cellValue.toString().trim();
          if (!evolutionText || evolutionText === '-' || evolutionText === '—' || 
              evolutionText.toLowerCase() === 'n/a' || evolutionText.toLowerCase() === 'na' ||
              evolutionText.toLowerCase() === 'none' || evolutionText.toLowerCase() === 'null' ||
              evolutionText === '0') continue;

          // Limpar texto de evolução
          let cleanText = evolutionText;
          cleanText = cleanText.replace(/https?:\/\/[^\s]+/g, '');
          cleanText = cleanText.replace(/humulos\.com[^\s]*/g, '');
          cleanText = cleanText.replace(/digimon[^\s]*/g, '');
          cleanText = cleanText.replace(/images[^\s]*/g, '');
          cleanText = cleanText.replace(/art[^\s]*/g, '');
          cleanText = cleanText.replace(/ts[^\s]*/g, '');
          cleanText = cleanText.replace(/ui_chara_icon_\d+\.jpg[^\s]*/g, '');
          cleanText = cleanText.trim();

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
            if (evoName.toLowerCase() !== name.toLowerCase()) {
              digimon.evolvesTo.push(evoName);
            }
          });
        }
      });

      // Criar grafo reverso
      digimons.forEach(digimon => {
        digimon.evolvesTo.forEach(evoName => {
          const targetDigimon = digimonMap.get(evoName.toLowerCase());
          if (targetDigimon && !targetDigimon.evolvesFrom.includes(digimon.name)) {
            targetDigimon.evolvesFrom.push(digimon.name);
          }
        });
      });

      // Gerar arquivo data.js
      const processedData = {
        meta: {
          source_file: 'digimons.xlsx',
          sheet: 'Digimon',
          generated_at: new Date().toISOString()
        },
        digimons
      };

      const dataJsContent = `// Dados dos Digimon extraídos do Excel
// Gerado automaticamente em ${new Date().toISOString()}

export const DIGIMON_DATA = ${JSON.stringify(processedData, null, 2)};

export default DIGIMON_DATA;
`;

      // Salvar arquivo data.js
      const dataJsPath = path.join(__dirname, 'src', 'data.js');
      fs.writeFileSync(dataJsPath, dataJsContent);

      console.log('✅ Novo data.js gerado com imagens!');
      console.log('📁 Localização:', dataJsPath);
      console.log('📊 Total de Digimon:', digimons.length);
      console.log('🖼️ Digimons com imagem:', digimons.filter(d => d.image_url).length);
    }

  } catch (error) {
    console.error('❌ Erro ao verificar imagens:', error.message);
  }
}

// Executar script
main().catch(console.error);
