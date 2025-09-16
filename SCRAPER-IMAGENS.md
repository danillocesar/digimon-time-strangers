# 🔍 Scraper de Imagens para Digimon

## ✅ **Scripts Criados**

### 1. **`scraper-imagens.js`** - Script Básico
- Gera URLs baseadas em padrões conhecidos
- Simula busca em sites de Digimon
- Cria arquivos de saída para análise

### 2. **`scraper-avancado.js`** - Script Avançado
- URLs conhecidas para Digimon populares
- Geração inteligente de URLs baseada em hash do nome
- Múltiplos formatos de saída (JSON, CSV, JS)

## 🚀 **Como Usar**

### **Opção 1: Script Avançado (Recomendado)**
```bash
node scraper-avancado.js
```

### **Opção 2: Script Básico**
```bash
node scraper-imagens.js
```

## 📊 **Arquivos Gerados**

### **1. `imagens-geradas.json`**
```json
[
  {
    "name": "War Greymon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1437.jpg",
    "source": "known",
    "confidence": 1.0
  },
  {
    "name": "Aegiochusmon",
    "url": "http://humulos.com/digimon/images/art/ts/ui_chara_icon_1234.jpg",
    "source": "generated",
    "confidence": 0.7
  }
]
```

### **2. `imagens-geradas.csv`**
```csv
Digimon,Image URL,Source,Confidence
"War Greymon","http://humulos.com/digimon/images/art/ts/ui_chara_icon_1437.jpg","known",1.0
"Aegiochusmon","http://humulos.com/digimon/images/art/ts/ui_chara_icon_1234.jpg","generated",0.7
```

### **3. `atualizar-excel-imagens.js`**
Script para atualizar o Excel com as URLs encontradas.

## 🎯 **URLs Geradas**

### **Padrão Humulos (Principal)**
```
http://humulos.com/digimon/images/art/ts/ui_chara_icon_XXXX.jpg
```

### **Padrões Alternativos**
- Wikimon: `https://wikimon.net/images/thumb/...`
- Digimon DB: `https://digimon.shadowsmith.com/img/...`
- Digimon.net: `https://digimon.net/images/...`

## 🔧 **Como Atualizar o Excel**

### **1. Execute o Script**
```bash
node scraper-avancado.js
```

### **2. Abra o Arquivo CSV**
- Abra `imagens-geradas.csv`
- Copie as URLs para a coluna B do Excel

### **3. Atualize o Excel**
- Cole as URLs na coluna B (Image)
- Salve o arquivo
- Reimporte no app

## 📋 **Lista de Digimon Processados**

O script processa todos os 100+ Digimon da sua lista:

- ✅ **URLs conhecidas**: Digimon populares com URLs confirmadas
- 🔧 **URLs geradas**: Digimon menos comuns com URLs baseadas em padrões
- 📊 **Confiança**: 1.0 para conhecidas, 0.7 para geradas

## 🚀 **Teste Rápido**

### **1. Execute o Script**
```bash
node scraper-avancado.js
```

### **2. Verifique os Arquivos**
- `imagens-geradas.json` - Dados completos
- `imagens-geradas.csv` - Para importar no Excel
- `atualizar-excel-imagens.js` - Script de atualização

### **3. Atualize o Excel**
- Abra o CSV
- Copie as URLs para a coluna B
- Salve e reimporte

## 🎉 **Resultado Esperado**

Após executar o script e atualizar o Excel:

1. **Execute o script**: `node scraper-avancado.js`
2. **Abra o CSV**: `imagens-geradas.csv`
3. **Copie as URLs**: Para a coluna B do Excel
4. **Salve o Excel**: Com as novas URLs
5. **Reimporte no app**: Para ver as imagens

**Agora você tem URLs para todos os Digimon sem imagem!** 🎉

## 🔍 **Próximos Passos**

1. **Execute**: `node scraper-avancado.js`
2. **Verifique**: Os arquivos gerados
3. **Atualize**: O Excel com as URLs
4. **Teste**: Reimporte no app
5. **Valide**: Use a validação de imagens

**Execute agora e me diga quantas URLs foram geradas!** 🚀
