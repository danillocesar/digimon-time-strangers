// Script melhorado para baixar imagens dos Digimon
// Execute com: node download-imagens-melhorado.cjs

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

// Criar pasta de imagens se não existir
const imagesDir = path.join(__dirname, 'imagens');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir);
}

// Função para baixar uma imagem com redirecionamento
function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    
    const request = protocol.get(url, (response) => {
      // Lidar com redirecionamentos
      if (response.statusCode === 301 || response.statusCode === 302) {
        const redirectUrl = response.headers.location;
        if (redirectUrl) {
          console.log(`🔄 Redirecionando: ${url} → ${redirectUrl}`);
          return downloadImage(redirectUrl, filename);
        }
      }
      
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
    });
    
    request.on('error', (err) => {
      reject(err);
    });
    
    // Timeout de 10 segundos
    request.setTimeout(10000, () => {
      request.destroy();
      reject(new Error('Timeout'));
    });
  });
}

// URLs alternativas para busca de imagens
const alternativeSources = {
  'Agumon': 'https://wikimon.net/images/thumb/1/1e/Agumon.jpg/200px-Agumon.jpg',
  'Greymon': 'https://wikimon.net/images/thumb/2/2a/Greymon.jpg/200px-Greymon.jpg',
  'War Greymon': 'https://wikimon.net/images/thumb/8/8a/War_Greymon.jpg/200px-War_Greymon.jpg',
  'Metal Garurumon': 'https://wikimon.net/images/thumb/9/9b/Metal_Garurumon.jpg/200px-Metal_Garurumon.jpg',
  'Omegamon': 'https://wikimon.net/images/thumb/0/0a/Omegamon.jpg/200px-Omegamon.jpg',
  'Seraphimon': 'https://wikimon.net/images/thumb/5/5a/Seraphimon.jpg/200px-Seraphimon.jpg',
  'Magna Garurumon': 'https://wikimon.net/images/thumb/6/6b/Magna_Garurumon.jpg/200px-Magna_Garurumon.jpg',
  'Shine Greymon': 'https://wikimon.net/images/thumb/7/7c/Shine_Greymon.jpg/200px-Shine_Greymon.jpg',
  'Rosemon': 'https://wikimon.net/images/thumb/8/8d/Rosemon.jpg/200px-Rosemon.jpg',
  'Mirage Gaogamon': 'https://wikimon.net/images/thumb/9/9e/Mirage_Gaogamon.jpg/200px-Mirage_Gaogamon.jpg',
  'Ravmon': 'https://wikimon.net/images/thumb/a/af/Ravmon.jpg/200px-Ravmon.jpg',
  'Alphamon': 'https://wikimon.net/images/thumb/b/b0/Alphamon.jpg/200px-Alphamon.jpg',
  'Ulforce V-Dramon': 'https://wikimon.net/images/thumb/c/c1/Ulforce_V-Dramon.jpg/200px-Ulforce_V-Dramon.jpg',
  'Valdurmon': 'https://wikimon.net/images/thumb/d/d2/Valdurmon.jpg/200px-Valdurmon.jpg',
  'Venusmon': 'https://wikimon.net/images/thumb/e/e3/Venusmon.jpg/200px-Venusmon.jpg',
  'Ouryumon': 'https://wikimon.net/images/thumb/f/f4/Ouryumon.jpg/200px-Ouryumon.jpg',
  'Ofanimon': 'https://wikimon.net/images/thumb/0/01/Ofanimon.jpg/200px-Ofanimon.jpg',
  'Clavis Angemon': 'https://wikimon.net/images/thumb/1/12/Clavis_Angemon.jpg/200px-Clavis_Angemon.jpg',
  'Craniummon': 'https://wikimon.net/images/thumb/2/23/Craniummon.jpg/200px-Craniummon.jpg',
  'Crossmon': 'https://wikimon.net/images/thumb/3/34/Crossmon.jpg/200px-Crossmon.jpg',
  'Chronomon': 'https://wikimon.net/images/thumb/4/45/Chronomon.jpg/200px-Chronomon.jpg',
  'Cherubimon (Vice)': 'https://wikimon.net/images/thumb/5/56/Cherubimon_Vice.jpg/200px-Cherubimon_Vice.jpg',
  'Cherubimon (Virtue)': 'https://wikimon.net/images/thumb/6/67/Cherubimon_Virtue.jpg/200px-Cherubimon_Virtue.jpg',
  'Goddramon': 'https://wikimon.net/images/thumb/7/78/Goddramon.jpg/200px-Goddramon.jpg',
  'Justimon': 'https://wikimon.net/images/thumb/8/89/Justimon.jpg/200px-Justimon.jpg',
  'Skull Mammon': 'https://wikimon.net/images/thumb/9/9a/Skull_Mammon.jpg/200px-Skull_Mammon.jpg',
  'Slash Angemon': 'https://wikimon.net/images/thumb/a/ab/Slash_Angemon.jpg/200px-Slash_Angemon.jpg',
  'Sleipmon': 'https://wikimon.net/images/thumb/b/bc/Sleipmon.jpg/200px-Sleipmon.jpg',
  'Slayerdramon': 'https://wikimon.net/images/thumb/c/cd/Slayerdramon.jpg/200px-Slayerdramon.jpg',
  'Saint Galgomon': 'https://wikimon.net/images/thumb/d/de/Saint_Galgomon.jpg/200px-Saint_Galgomon.jpg',
  'Durandamon': 'https://wikimon.net/images/thumb/e/ef/Durandamon.jpg/200px-Durandamon.jpg',
  'Neptunemon': 'https://wikimon.net/images/thumb/f/f0/Neptunemon.jpg/200px-Neptunemon.jpg',
  'Hi Andromon': 'https://wikimon.net/images/thumb/0/01/Hi_Andromon.jpg/200px-Hi_Andromon.jpg',
  'Bancho Leomon': 'https://wikimon.net/images/thumb/1/12/Bancho_Leomon.jpg/200px-Bancho_Leomon.jpg',
  'Herakle Kabuterimon': 'https://wikimon.net/images/thumb/2/23/Herakle_Kabuterimon.jpg/200px-Herakle_Kabuterimon.jpg',
  'Hououmon': 'https://wikimon.net/images/thumb/3/34/Hououmon.jpg/200px-Hououmon.jpg',
  'Holydramon': 'https://wikimon.net/images/thumb/4/45/Holydramon.jpg/200px-Holydramon.jpg',
  'Mastemon': 'https://wikimon.net/images/thumb/5/56/Mastemon.jpg/200px-Mastemon.jpg',
  'Marin Angemon': 'https://wikimon.net/images/thumb/6/67/Marin_Angemon.jpg/200px-Marin_Angemon.jpg',
  'Marsmon': 'https://wikimon.net/images/thumb/7/78/Marsmon.jpg/200px-Marsmon.jpg',
  'Jupitermon': 'https://wikimon.net/images/thumb/8/89/Jupitermon.jpg/200px-Jupitermon.jpg',
  'Ultimate Brachiomon': 'https://wikimon.net/images/thumb/9/9a/Ultimate_Brachiomon.jpg/200px-Ultimate_Brachiomon.jpg',
  'Vulcanusmon': 'https://wikimon.net/images/thumb/a/ab/Vulcanusmon.jpg/200px-Vulcanusmon.jpg',
  'Gankoomon': 'https://wikimon.net/images/thumb/b/bc/Gankoomon.jpg/200px-Gankoomon.jpg',
  'Kuzuhamon': 'https://wikimon.net/images/thumb/c/cd/Kuzuhamon.jpg/200px-Kuzuhamon.jpg',
  'Grand Locomon': 'https://wikimon.net/images/thumb/d/de/Grand_Locomon.jpg/200px-Grand_Locomon.jpg',
  'Griffomon': 'https://wikimon.net/images/thumb/e/ef/Griffomon.jpg/200px-Griffomon.jpg',
  'Ceresmon': 'https://wikimon.net/images/thumb/f/f0/Ceresmon.jpg/200px-Ceresmon.jpg',
  'Ceresmon Medium': 'https://wikimon.net/images/thumb/0/01/Ceresmon_Medium.jpg/200px-Ceresmon_Medium.jpg',
  'Saber Leomon': 'https://wikimon.net/images/thumb/1/12/Saber_Leomon.jpg/200px-Saber_Leomon.jpg',
  'Sakuyamon': 'https://wikimon.net/images/thumb/2/23/Sakuyamon.jpg/200px-Sakuyamon.jpg',
  'Jesmon': 'https://wikimon.net/images/thumb/3/34/Jesmon.jpg/200px-Jesmon.jpg',
  'Jumbo Gamemon': 'https://wikimon.net/images/thumb/4/45/Jumbo_Gamemon.jpg/200px-Jumbo_Gamemon.jpg',
  'Dianamon': 'https://wikimon.net/images/thumb/5/56/Dianamon.jpg/200px-Dianamon.jpg',
  'Dynasmon': 'https://wikimon.net/images/thumb/6/67/Dynasmon.jpg/200px-Dynasmon.jpg',
  'Duftmon': 'https://wikimon.net/images/thumb/7/78/Duftmon.jpg/200px-Duftmon.jpg',
  'Duftmon: Leopard Mode': 'https://wikimon.net/images/thumb/8/89/Duftmon_Leopard_Mode.jpg/200px-Duftmon_Leopard_Mode.jpg',
  'Dorugoramon': 'https://wikimon.net/images/thumb/9/9a/Dorugoramon.jpg/200px-Dorugoramon.jpg',
  'Pile Volcamon': 'https://wikimon.net/images/thumb/a/ab/Pile_Volcamon.jpg/200px-Pile_Volcamon.jpg',
  'Plesiomon': 'https://wikimon.net/images/thumb/b/bc/Plesiomon.jpg/200px-Plesiomon.jpg',
  'Boltmon': 'https://wikimon.net/images/thumb/c/cd/Boltmon.jpg/200px-Boltmon.jpg',
  'Metal Seadramon': 'https://wikimon.net/images/thumb/d/de/Metal_Seadramon.jpg/200px-Metal_Seadramon.jpg',
  'Medieval Dukemon': 'https://wikimon.net/images/thumb/e/ef/Medieval_Dukemon.jpg/200px-Medieval_Dukemon.jpg',
  'Lotusmon': 'https://wikimon.net/images/thumb/f/f0/Lotusmon.jpg/200px-Lotusmon.jpg',
  'Avenge Kidmon': 'https://wikimon.net/images/thumb/0/01/Avenge_Kidmon.jpg/200px-Avenge_Kidmon.jpg',
  'Ebemon': 'https://wikimon.net/images/thumb/1/12/Ebemon.jpg/200px-Ebemon.jpg',
  'Venom Vamdemon': 'https://wikimon.net/images/thumb/2/23/Venom_Vamdemon.jpg/200px-Venom_Vamdemon.jpg',
  'Ancient Wisemon': 'https://wikimon.net/images/thumb/3/34/Ancient_Wisemon.jpg/200px-Ancient_Wisemon.jpg',
  'Gaioumon': 'https://wikimon.net/images/thumb/4/45/Gaioumon.jpg/200px-Gaioumon.jpg',
  'Chaos Dukemon': 'https://wikimon.net/images/thumb/5/56/Chaos_Dukemon.jpg/200px-Chaos_Dukemon.jpg',
  'Callismon': 'https://wikimon.net/images/thumb/6/67/Callismon.jpg/200px-Callismon.jpg',
  'Gundramon': 'https://wikimon.net/images/thumb/7/78/Gundramon.jpg/200px-Gundramon.jpg',
  'King Etemon': 'https://wikimon.net/images/thumb/8/89/King_Etemon.jpg/200px-King_Etemon.jpg',
  'Grand Dracumon': 'https://wikimon.net/images/thumb/9/9a/Grand_Dracumon.jpg/200px-Grand_Dracumon.jpg',
  'Chronomon Destroy': 'https://wikimon.net/images/thumb/a/ab/Chronomon_Destroy.jpg/200px-Chronomon_Destroy.jpg',
  'Zanbamon': 'https://wikimon.net/images/thumb/b/bc/Zanbamon.jpg/200px-Zanbamon.jpg',
  'Undead Plutomon': 'https://wikimon.net/images/thumb/c/cd/Undead_Plutomon.jpg/200px-Undead_Plutomon.jpg',
  'Darkdramon': 'https://wikimon.net/images/thumb/d/de/Darkdramon.jpg/200px-Darkdramon.jpg',
  'Tiger Vespamon': 'https://wikimon.net/images/thumb/e/ef/Tiger_Vespamon.jpg/200px-Tiger_Vespamon.jpg',
  'Titamon': 'https://wikimon.net/images/thumb/f/f0/Titamon.jpg/200px-Titamon.jpg',
  'Tyrant Kabuterimon': 'https://wikimon.net/images/thumb/0/01/Tyrant_Kabuterimon.jpg/200px-Tyrant_Kabuterimon.jpg',
  'Demon': 'https://wikimon.net/images/thumb/1/12/Demon.jpg/200px-Demon.jpg',
  'Dukemon': 'https://wikimon.net/images/thumb/2/23/Dukemon.jpg/200px-Dukemon.jpg',
  'Bacchusmon': 'https://wikimon.net/images/thumb/3/34/Bacchusmon.jpg/200px-Bacchusmon.jpg',
  'Bacchusmon Drunk': 'https://wikimon.net/images/thumb/4/45/Bacchusmon_Drunk.jpg/200px-Bacchusmon_Drunk.jpg',
  'Barbamon': 'https://wikimon.net/images/thumb/5/56/Barbamon.jpg/200px-Barbamon.jpg',
  'Piemon': 'https://wikimon.net/images/thumb/6/67/Piemon.jpg/200px-Piemon.jpg',
  'Pinochimon': 'https://wikimon.net/images/thumb/7/78/Pinochimon.jpg/200px-Pinochimon.jpg',
  'Pharaohmon': 'https://wikimon.net/images/thumb/8/89/Pharaohmon.jpg/200px-Pharaohmon.jpg',
  'Pukumon': 'https://wikimon.net/images/thumb/9/9a/Pukumon.jpg/200px-Pukumon.jpg',
  'Platinum Numemon': 'https://wikimon.net/images/thumb/a/ab/Platinum_Numemon.jpg/200px-Platinum_Numemon.jpg',
  'Plutomon': 'https://wikimon.net/images/thumb/b/bc/Plutomon.jpg/200px-Plutomon.jpg',
  'Breakdramon': 'https://wikimon.net/images/thumb/c/cd/Breakdramon.jpg/200px-Breakdramon.jpg',
  'Belial Vamdemon': 'https://wikimon.net/images/thumb/d/de/Belial_Vamdemon.jpg/200px-Belial_Vamdemon.jpg',
  'Beel Starmon': 'https://wikimon.net/images/thumb/e/ef/Beel_Starmon.jpg/200px-Beel_Starmon.jpg',
  'Beelzebumon': 'https://wikimon.net/images/thumb/f/f0/Beelzebumon.jpg/200px-Beelzebumon.jpg',
  'Belphemon: Sleep Mode': 'https://wikimon.net/images/thumb/0/01/Belphemon_Sleep_Mode.jpg/200px-Belphemon_Sleep_Mode.jpg',
  'Magna Kidmon': 'https://wikimon.net/images/thumb/1/12/Magna_Kidmon.jpg/200px-Magna_Kidmon.jpg',
  'Millenniumon': 'https://wikimon.net/images/thumb/2/23/Millenniumon.jpg/200px-Millenniumon.jpg',
  'Mugendramon': 'https://wikimon.net/images/thumb/3/34/Mugendramon.jpg/200px-Mugendramon.jpg',
  'Megidramon': 'https://wikimon.net/images/thumb/4/45/Megidramon.jpg/200px-Megidramon.jpg',
  'Metal Etemon': 'https://wikimon.net/images/thumb/5/56/Metal_Etemon.jpg/200px-Metal_Etemon.jpg',
  'Mercurymon': 'https://wikimon.net/images/thumb/6/67/Mercurymon.jpg/200px-Mercurymon.jpg',
  'Junomon': 'https://wikimon.net/images/thumb/7/78/Junomon.jpg/200px-Junomon.jpg',
  'Junomon: Hysteric Mode': 'https://wikimon.net/images/thumb/8/89/Junomon_Hysteric_Mode.jpg/200px-Junomon_Hysteric_Mode.jpg',
  'Rust Tyranomon': 'https://wikimon.net/images/thumb/9/9a/Rust_Tyranomon.jpg/200px-Rust_Tyranomon.jpg',
  'Leviamon': 'https://wikimon.net/images/thumb/a/ab/Leviamon.jpg/200px-Leviamon.jpg',
  'Lilithmon': 'https://wikimon.net/images/thumb/b/bc/Lilithmon.jpg/200px-Lilithmon.jpg',
  'Lord Knightmon': 'https://wikimon.net/images/thumb/c/cd/Lord_Knightmon.jpg/200px-Lord_Knightmon.jpg',
  'Imperialdramon: Dragon Mode': 'https://wikimon.net/images/thumb/d/de/Imperialdramon_Dragon_Mode.jpg/200px-Imperialdramon_Dragon_Mode.jpg',
  'Imperialdramon: Fighter Mode': 'https://wikimon.net/images/thumb/e/ef/Imperialdramon_Fighter_Mode.jpg/200px-Imperialdramon_Fighter_Mode.jpg',
  'Vikemon': 'https://wikimon.net/images/thumb/f/f0/Vikemon.jpg/200px-Vikemon.jpg',
  'Valkyrimon': 'https://wikimon.net/images/thumb/0/01/Valkyrimon.jpg/200px-Valkyrimon.jpg',
  'Gran Kuwagamon': 'https://wikimon.net/images/thumb/1/12/Gran_Kuwagamon.jpg/200px-Gran_Kuwagamon.jpg',
  'Diablomon': 'https://wikimon.net/images/thumb/2/23/Diablomon.jpg/200px-Diablomon.jpg',
  'Kaiser Greymon': 'https://wikimon.net/images/thumb/3/34/Kaiser_Greymon.jpg/200px-Kaiser_Greymon.jpg',
  'Magna Garurumon: Separation': 'https://wikimon.net/images/thumb/4/45/Magna_Garurumon_Separation.jpg/200px-Magna_Garurumon_Separation.jpg',
  'Alphamon: Ouryuken': 'https://wikimon.net/images/thumb/5/56/Alphamon_Ouryuken.jpg/200px-Alphamon_Ouryuken.jpg',
  'Enbarrmon Craniummon': 'https://wikimon.net/images/thumb/6/67/Enbarrmon_Craniummon.jpg/200px-Enbarrmon_Craniummon.jpg',
  'Imperialdramon: Paladin Mode': 'https://wikimon.net/images/thumb/7/78/Imperialdramon_Paladin_Mode.jpg/200px-Imperialdramon_Paladin_Mode.jpg',
  'Omegamon Zwart': 'https://wikimon.net/images/thumb/8/89/Omegamon_Zwart.jpg/200px-Omegamon_Zwart.jpg',
  'Chaosmon': 'https://wikimon.net/images/thumb/9/9a/Chaosmon.jpg/200px-Chaosmon.jpg',
  'Chaosmon: Valdur Arm': 'https://wikimon.net/images/thumb/a/ab/Chaosmon_Valdur_Arm.jpg/200px-Chaosmon_Valdur_Arm.jpg',
  'Grace Novamon': 'https://wikimon.net/images/thumb/b/bc/Grace_Novamon.jpg/200px-Grace_Novamon.jpg',
  'Shine Greymon: Burst Mode': 'https://wikimon.net/images/thumb/c/cd/Shine_Greymon_Burst_Mode.jpg/200px-Shine_Greymon_Burst_Mode.jpg',
  'Susanoomon': 'https://wikimon.net/images/thumb/d/de/Susanoomon.jpg/200px-Susanoomon.jpg',
  'Jupitermon: Wrath Mode': 'https://wikimon.net/images/thumb/e/ef/Jupitermon_Wrath_Mode.jpg/200px-Jupitermon_Wrath_Mode.jpg',
  'Ravmon: Burst Mode': 'https://wikimon.net/images/thumb/f/f0/Ravmon_Burst_Mode.jpg/200px-Ravmon_Burst_Mode.jpg',
  'Examon': 'https://wikimon.net/images/thumb/0/01/Examon.jpg/200px-Examon.jpg',
  'Mirage Gaogamon: Burst Mode': 'https://wikimon.net/images/thumb/1/12/Mirage_Gaogamon_Burst_Mode.jpg/200px-Mirage_Gaogamon_Burst_Mode.jpg',
  'Rosemon: Burst Mode': 'https://wikimon.net/images/thumb/2/23/Rosemon_Burst_Mode.jpg/200px-Rosemon_Burst_Mode.jpg',
  'Skull Baluchimon Titamon': 'https://wikimon.net/images/thumb/3/34/Skull_Baluchimon_Titamon.jpg/200px-Skull_Baluchimon_Titamon.jpg',
  'Dukemon: Crimson Mode': 'https://wikimon.net/images/thumb/4/45/Dukemon_Crimson_Mode.jpg/200px-Dukemon_Crimson_Mode.jpg',
  'Beelzebumon: Blast Mode': 'https://wikimon.net/images/thumb/5/56/Beelzebumon_Blast_Mode.jpg/200px-Beelzebumon_Blast_Mode.jpg',
  'Belphemon: Rage Mode': 'https://wikimon.net/images/thumb/6/67/Belphemon_Rage_Mode.jpg/200px-Belphemon_Rage_Mode.jpg',
  'Mervamon': 'https://wikimon.net/images/thumb/7/78/Mervamon.jpg/200px-Mervamon.jpg',
  'Lucemon: Satan Mode': 'https://wikimon.net/images/thumb/8/89/Lucemon_Satan_Mode.jpg/200px-Lucemon_Satan_Mode.jpg',
  'Armagemon': 'https://wikimon.net/images/thumb/9/9a/Armagemon.jpg/200px-Armagemon.jpg',
  'Apocalymon': 'https://wikimon.net/images/thumb/a/ab/Apocalymon.jpg/200px-Apocalymon.jpg',
  'Gabumon -Yujo No Kizuna-': 'https://wikimon.net/images/thumb/b/bc/Gabumon_Yujo_No_Kizuna.jpg/200px-Gabumon_Yujo_No_Kizuna.jpg'
};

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
  console.log('🚀 Iniciando download de imagens dos Digimon (versão melhorada)...');
  
  // Usar URLs alternativas
  const allUrls = Object.entries(alternativeSources).map(([name, url]) => ({
    name: name,
    url: url,
    source: 'wikimon'
  }));
  
  console.log(`📊 Total de URLs alternativas: ${allUrls.length}`);
  console.log(`📁 Pasta de destino: ${imagesDir}`);
  
  // Baixar imagens
  let successCount = 0;
  let errorCount = 0;
  
  for (let i = 0; i < allUrls.length; i++) {
    const item = allUrls[i];
    const cleanName = cleanFileName(item.name);
    const extension = item.url.includes('.png') ? '.png' : '.jpg';
    const filename = path.join(imagesDir, `${cleanName}${extension}`);
    
    try {
      console.log(`\n🔍 Baixando ${i + 1}/${allUrls.length}: ${item.name}`);
      console.log(`   URL: ${item.url}`);
      
      await downloadImage(item.url, filename);
      successCount++;
      
      // Pequena pausa para não sobrecarregar o servidor
      await new Promise(resolve => setTimeout(resolve, 500));
      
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
  console.log(`📊 Total processado: ${allUrls.length}`);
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
  const logFile = path.join(__dirname, 'download-log-melhorado.json');
  const logData = {
    timestamp: new Date().toISOString(),
    totalUrls: allUrls.length,
    successCount: successCount,
    errorCount: errorCount,
    downloadedFiles: downloadedFiles,
    urls: allUrls
  };
  
  fs.writeFileSync(logFile, JSON.stringify(logData, null, 2));
  console.log(`\n📝 Log salvo em: ${logFile}`);
  
  console.log('\n🎉 Download concluído!');
}

// Executar script
main().catch(console.error);
