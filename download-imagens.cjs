// Script para baixar todas as imagens dos Digimon
// Execute com: node download-imagens.cjs

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

// Criar pasta de imagens se não existir
const imagesDir = path.join(__dirname, 'imagens');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir);
}

// Função para baixar uma imagem
function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    
    protocol.get(url, (response) => {
      if (response.statusCode === 200) {
        const fileStream = fs.createWriteStream(filename);
        response.pipe(fileStream);
        
        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`✅ Baixado: ${path.basename(filename)}`);
          resolve();
        });
        
        fileStream.on('error', (err) => {
          fs.unlink(filename, () => {}); // Deletar arquivo parcial
          reject(err);
        });
      } else {
        reject(new Error(`Status ${response.statusCode} para ${url}`));
      }
    }).on('error', (err) => {
      reject(err);
    });
  });
}

// Função para extrair URLs do Excel
async function extractUrlsFromExcel() {
  const XLSX = require('xlsx');
  
  try {
    // Ler o arquivo Excel
    const workbook = XLSX.readFile(path.join(__dirname, 'src', 'assets', 'digimons.xlsx'));
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    
    const urls = [];
    const headers = data[0] || [];
    
    // Encontrar coluna de imagem
    const imageIndex = headers.findIndex(h => {
      const header = h ? h.toString().toLowerCase() : '';
      return header.includes('image') || header.includes('img') || header.includes('url');
    });
    
    if (imageIndex === -1) {
      console.log('❌ Coluna de imagem não encontrada no Excel');
      return urls;
    }
    
    console.log(`📊 Coluna de imagem encontrada: ${headers[imageIndex]} (índice ${imageIndex})`);
    
    // Extrair URLs
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const name = row[0] ? row[0].toString().trim() : '';
      const imageUrl = row[imageIndex] ? row[imageIndex].toString().trim() : '';
      
      if (name && imageUrl && imageUrl.startsWith('http')) {
        urls.push({
          name: name,
          url: imageUrl,
          source: 'excel'
        });
      }
    }
    
    console.log(`📊 URLs extraídas do Excel: ${urls.length}`);
    return urls;
    
  } catch (error) {
    console.error('❌ Erro ao ler Excel:', error.message);
    return [];
  }
}

// Função para carregar URLs geradas
function loadGeneratedUrls() {
  try {
    const jsonFile = path.join(__dirname, 'imagens-geradas.json');
    if (fs.existsSync(jsonFile)) {
      const data = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
      console.log(`📊 URLs carregadas do arquivo gerado: ${data.length}`);
      return data;
    }
  } catch (error) {
    console.error('❌ Erro ao carregar URLs geradas:', error.message);
  }
  return [];
}

// Função para limpar nome do arquivo
function cleanFileName(name) {
  return name
    .replace(/[:\s-]/g, '_')
    .replace(/[()]/g, '')
    .replace(/[^a-zA-Z0-9_]/g, '')
    .toLowerCase();
}

// Função principal
async function main() {
  console.log('🚀 Iniciando download de imagens dos Digimon...');
  
  // Extrair URLs do Excel
  console.log('\n📊 Extraindo URLs do Excel...');
  const excelUrls = await extractUrlsFromExcel();
  
  // Carregar URLs geradas
  console.log('\n📊 Carregando URLs geradas...');
  const generatedUrls = loadGeneratedUrls();
  
  // Combinar todas as URLs
  const allUrls = [...excelUrls, ...generatedUrls];
  
  // Remover duplicatas baseado no nome
  const uniqueUrls = [];
  const seenNames = new Set();
  
  allUrls.forEach(item => {
    const cleanName = cleanFileName(item.name);
    if (!seenNames.has(cleanName)) {
      seenNames.add(cleanName);
      uniqueUrls.push(item);
    }
  });
  
  console.log(`\n📊 Total de URLs únicas: ${uniqueUrls.length}`);
  console.log(`📁 Pasta de destino: ${imagesDir}`);
  
  // Baixar imagens
  let successCount = 0;
  let errorCount = 0;
  
  for (let i = 0; i < uniqueUrls.length; i++) {
    const item = uniqueUrls[i];
    const cleanName = cleanFileName(item.name);
    const extension = item.url.includes('.png') ? '.png' : '.jpg';
    const filename = path.join(imagesDir, `${cleanName}${extension}`);
    
    try {
      console.log(`\n🔍 Baixando ${i + 1}/${uniqueUrls.length}: ${item.name}`);
      console.log(`   URL: ${item.url}`);
      
      await downloadImage(item.url, filename);
      successCount++;
      
      // Pequena pausa para não sobrecarregar o servidor
      await new Promise(resolve => setTimeout(resolve, 100));
      
    } catch (error) {
      console.error(`❌ Erro ao baixar ${item.name}: ${error.message}`);
      errorCount++;
    }
  }
  
  // Resumo final
  console.log('\n📋 RESUMO DO DOWNLOAD:');
  console.log('=====================================');
  console.log(`✅ Imagens baixadas com sucesso: ${successCount}`);
  console.log(`❌ Erros no download: ${errorCount}`);
  console.log(`📊 Total processado: ${uniqueUrls.length}`);
  console.log(`📁 Pasta: ${imagesDir}`);
  
  // Listar arquivos baixados
  const downloadedFiles = fs.readdirSync(imagesDir);
  console.log(`\n📁 Arquivos na pasta imagens: ${downloadedFiles.length}`);
  
  if (downloadedFiles.length > 0) {
    console.log('\n📋 PRIMEIROS 10 ARQUIVOS:');
    downloadedFiles.slice(0, 10).forEach(file => {
      console.log(`   • ${file}`);
    });
    
    if (downloadedFiles.length > 10) {
      console.log(`   ... e mais ${downloadedFiles.length - 10} arquivos`);
    }
  }
  
  // Salvar log de download
  const logFile = path.join(__dirname, 'download-log.json');
  const logData = {
    timestamp: new Date().toISOString(),
    totalUrls: uniqueUrls.length,
    successCount: successCount,
    errorCount: errorCount,
    downloadedFiles: downloadedFiles,
    urls: uniqueUrls
  };
  
  fs.writeFileSync(logFile, JSON.stringify(logData, null, 2));
  console.log(`\n📝 Log salvo em: ${logFile}`);
  
  console.log('\n🎉 Download concluído!');
}

// Executar script
main().catch(console.error);
