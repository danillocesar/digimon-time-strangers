// Script para inspecionar o conteúdo do Excel
// Execute com: node inspecionar-excel.cjs

const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

// Função principal
async function main() {
  try {
    console.log('🔍 Inspecionando conteúdo do Excel...');
    
    // Ler o arquivo Excel
    const excelPath = path.join(__dirname, 'src', 'assets', 'digimons.xlsx');
    const workbook = XLSX.readFile(excelPath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    console.log('📋 Planilha:', sheetName);
    console.log('📊 Total de linhas:', rawData.length);

    // Mostrar cabeçalhos
    const headers = rawData[0] || [];
    console.log('\n📋 CABEÇALHOS:');
    headers.forEach((header, index) => {
      console.log(`${index}: "${header}"`);
    });

    // Mostrar primeiras 5 linhas de dados
    console.log('\n📊 PRIMEIRAS 5 LINHAS DE DADOS:');
    for (let i = 1; i <= Math.min(5, rawData.length - 1); i++) {
      const row = rawData[i];
      console.log(`\nLinha ${i}:`);
      row.forEach((cell, index) => {
        if (cell) {
          const value = cell.toString().trim();
          if (value.length > 100) {
            console.log(`  ${index}: "${value.substring(0, 100)}..."`);
          } else {
            console.log(`  ${index}: "${value}"`);
          }
        }
      });
    }

    // Procurar por colunas com URLs
    console.log('\n🔍 PROCURANDO POR URLs:');
    let urlCount = 0;
    for (let i = 1; i < rawData.length; i++) {
      const row = rawData[i];
      for (let j = 0; j < row.length; j++) {
        const cell = row[j];
        if (cell) {
          const value = cell.toString().trim();
          if (value.includes('http') || value.includes('humulos.com')) {
            urlCount++;
            if (urlCount <= 10) {
              console.log(`Linha ${i}, Coluna ${j}: "${value.substring(0, 80)}..."`);
            }
          }
        }
      }
    }
    console.log(`Total de células com URLs: ${urlCount}`);

  } catch (error) {
    console.error('❌ Erro ao inspecionar Excel:', error.message);
  }
}

// Executar script
main().catch(console.error);
