import { useState } from 'react';
import * as XLSX from 'xlsx';

const Header = ({ onDataUpdate, currentData }) => {
  const [isImporting, setIsImporting] = useState(false);

  const handleJsonImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonData = JSON.parse(e.target.result);
        if (jsonData.digimons && Array.isArray(jsonData.digimons)) {
          onDataUpdate(jsonData);
          alert('Dados JSON importados com sucesso!');
        } else {
          alert('Formato de arquivo JSON inválido. Certifique-se de que contém a estrutura correta.');
        }
      } catch (error) {
        alert('Erro ao ler arquivo JSON: ' + error.message);
      }
    };
    reader.readAsText(file);
    event.target.value = ''; // Limpar input
  };

  const handleExcelImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsImporting(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // Procurar pela aba "Digimon"
        const sheetName = workbook.SheetNames.find(name => 
          name.toLowerCase().includes('digimon')
        ) || workbook.SheetNames[0];
        
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        
        // Processar dados do Excel
        const processedData = processExcelData(jsonData, file.name);
        onDataUpdate(processedData);
        
        const totalDigimons = processedData.digimons.length;
        const digimonsWithImages = processedData.digimons.filter(d => d.image_url).length;
        
        alert(`Dados Excel importados com sucesso!\n\n📊 Total de Digimon: ${totalDigimons}\n🖼️ Com imagens: ${digimonsWithImages}\n📈 Taxa de imagens: ${Math.round((digimonsWithImages / totalDigimons) * 100)}%`);
      } catch (error) {
        alert('Erro ao ler arquivo Excel: ' + error.message);
      } finally {
        setIsImporting(false);
      }
    };
    reader.readAsArrayBuffer(file);
    event.target.value = ''; // Limpar input
  };

  const processExcelData = (rawData, fileName) => {
    const headers = rawData[0] || [];
    const dataRows = rawData.slice(1);
    
    // Encontrar índices das colunas com busca mais robusta
    const nameIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('name'));
    const numberIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('number'));
    const stageIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('stage'));
    const attributeIndex = headers.findIndex(h => h && h.toString().toLowerCase().includes('attribute'));
    
    // Buscar coluna de imagem com diferentes variações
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
      console.log(`Usando coluna B (índice ${imageIndex}) como coluna de imagem`);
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
    
    console.log('Cabeçalhos da planilha:', headers);
    
    const digimons = [];
    const digimonMap = new Map();
    
    // Primeira passagem: criar todos os digimons
    dataRows.forEach((row, index) => {
      if (!row[nameIndex]) return;
      
      const name = row[nameIndex].toString().trim();
      if (!name) return;
      
      // Extrair URL da imagem (agora em texto direto)
      let imageUrl = '';
      if (imageIndex >= 0 && row[imageIndex]) {
        const imageValue = row[imageIndex].toString().trim();
        
        // Validar se é uma URL válida (agora são URLs diretas)
        if (imageValue && 
            (imageValue.startsWith('http') || 
             imageValue.startsWith('https') || 
             imageValue.startsWith('data:') ||
             imageValue.startsWith('/') ||
             imageValue.includes('.'))) {
          imageUrl = imageValue;
          console.log(`✅ Imagem extraída para ${name}: ${imageUrl}`);
        } else {
          console.log(`❌ URL inválida para ${name}: "${imageValue}"`);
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
    
    // Segunda passagem: processar evoluções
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
    
    console.log('Digimons processados:', digimons.length);
    console.log('Digimons com imagem:', digimons.filter(d => d.image_url).length);
    
    // Validar URLs de imagem
    const validateImages = async () => {
      console.log('🔍 Iniciando validação de imagens...');
      const digimonsWithImages = digimons.filter(d => d.image_url);
      console.log(`📊 Digimons com imagem para validar: ${digimonsWithImages.length}`);
      
      const invalidImages = [];
      
      // Primeira validação: URLs suspeitas
      digimonsWithImages.forEach(digimon => {
        const url = digimon.image_url;
        if (!url.startsWith('http') || 
            url.includes('undefined') || 
            url.includes('null') || 
            url.length < 10 ||
            !url.includes('.')) {
          invalidImages.push(digimon);
          console.log(`⚠️  URL suspeita: ${digimon.name} - ${url}`);
        }
      });
      
      console.log(`🔍 URLs suspeitas encontradas: ${invalidImages.length}`);
      
      // Segunda validação: Teste de carregamento
      for (const digimon of digimonsWithImages) {
        try {
          const response = await fetch(digimon.image_url, { method: 'HEAD' });
          if (!response.ok) {
            invalidImages.push(digimon);
            console.log(`❌ Erro de carregamento: ${digimon.name} - Status: ${response.status}`);
          }
        } catch (error) {
          invalidImages.push(digimon);
          console.log(`❌ Erro de carregamento: ${digimon.name} - ${error.message}`);
        }
      }
      
      // Mostrar apenas os inválidos
      if (invalidImages.length > 0) {
        console.log('\n📋 DIGIMON COM IMAGENS INVÁLIDAS:');
        console.log('=====================================');
        invalidImages.forEach(digimon => {
          console.log(`• ${digimon.name}`);
        });
        console.log('=====================================');
        console.log(`Total: ${invalidImages.length}`);
      } else {
        console.log('\n✅ Todas as imagens são válidas!');
      }
    };
    
    // Executar validação em background
    validateImages();
    
    return {
      meta: {
        source_file: fileName,
        sheet: "Digimon",
        generated_at: new Date().toISOString()
      },
      digimons
    };
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(currentData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'digimon-data.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <header className="bg-gradient-to-r from-digimon-dark to-purple-900/30 border-b border-purple-500/20">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-digimon-purple to-digimon-pink bg-clip-text text-transparent">
            Time Strange — Dex Evolutiva
          </h1>
          
          <div className="flex flex-wrap gap-2">
            <label className="btn-primary cursor-pointer">
              {isImporting ? 'Importando...' : 'Importar JSON'}
              <input
                type="file"
                accept=".json"
                onChange={handleJsonImport}
                className="hidden"
                disabled={isImporting}
              />
            </label>
            
            <label className="btn-primary cursor-pointer">
              {isImporting ? 'Importando...' : 'Importar Excel'}
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleExcelImport}
                className="hidden"
                disabled={isImporting}
              />
            </label>
            
            <button
              onClick={handleExport}
              className="btn-secondary"
            >
              Baixar data.json
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
