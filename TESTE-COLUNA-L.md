# 🖼️ Teste do Importador - Coluna L

## ✅ Ajustes Implementados

### 🔍 **Coluna L Específica**
O importador agora:
- ✅ Usa **coluna L (índice 11)** como coluna de imagem
- ✅ Evoluções começam na **coluna M (índice 12)**
- ✅ Logs mostram qual coluna está sendo usada

### 📊 **Estrutura Esperada do Excel**
```
| A | B | C | D | E | F | G | H | I | J | K | L (Image) | M+ (Evolutions) |
|---|---|---|---|---|---|---|---|---|---|---|-----------|-----------------|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10| 11| http://... | Evo1, Evo2      |
```

## 🚀 Como Testar

### 1. **Acesse o App**
- URL: `http://localhost:5173/`
- Servidor deve estar rodando

### 2. **Importe o Excel**
1. Clique em "Importar Excel"
2. Selecione `src/assets/digimons.xlsx`
3. Veja os logs no console (F12)

### 3. **Verifique os Logs**
No console do navegador, você deve ver:
```
Cabeçalhos da planilha: ["Number", "Name", "Stage", "Attribute", ..., "Image URL"]
Índices encontrados: {name: 1, number: 0, stage: 2, attribute: 3, image: 11, evolution: 12}
Usando coluna L (índice 11) como coluna de imagem
✅ Imagem extraída para Kuramon: http://humulos.com/digimon/images/art/ts/ui_chara_icon_1437.jpg
📊 Total de Digimon: 451
🖼️ Com imagens: 400+
```

### 4. **Resultado Esperado**
- ✅ URLs extraídas da coluna L
- ✅ Imagens aparecem nos cards
- ✅ Evoluções processadas das colunas M+
- ✅ Estatísticas corretas

## 🔧 **Código Atualizado**

```javascript
// Usar coluna L (índice 11) como coluna de imagem
if (imageIndex === -1) {
  imageIndex = 11; // Coluna L
  console.log(`Usando coluna L (índice ${imageIndex}) como coluna de imagem`);
}

// Evoluções começam após coluna L
const evolutionStartIndex = 12; // Após coluna L
```

## 🎯 **Teste Agora!**

1. **Acesse**: `http://localhost:5173/`
2. **Importe**: `src/assets/digimons.xlsx`
3. **Veja**: Imagens da coluna L aparecendo nos cards
4. **Verifique**: Logs mostram "Usando coluna L (índice 11)"

**Agora o importador está configurado para a coluna L!** 🎉
