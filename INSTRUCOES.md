# 🚀 Time Strange — Dex Evolutiva - Instruções de Uso

## ✅ Projeto Concluído!

O projeto **Time Strange — Dex Evolutiva** foi criado com sucesso! Aqui está tudo que foi implementado:

## 🎯 Funcionalidades Implementadas

### ✅ SPA 100% Client-Side
- ✅ React + Vite configurado
- ✅ Funciona offline sem servidor
- ✅ Roteamento por hash (#/, #/digimon/NOME)
- ✅ Dados embutidos em data.js

### ✅ Duas Telas Principais
- ✅ **Lista de Digimon**: Grid responsivo com cards, busca instantânea
- ✅ **Detalhe do Digimon**: Informações completas, evoluções, árvore recursiva

### ✅ Importação/Exportação
- ✅ **Importar JSON**: Botão para carregar arquivos JSON
- ✅ **Importar Excel**: Processamento de .xlsx com SheetJS
- ✅ **Exportar JSON**: Download do dataset atual
- ✅ **Persistência**: Salva automaticamente no localStorage

### ✅ Design Moderno
- ✅ Tema escuro com gradientes roxos/azuis
- ✅ Cards interativos com hover effects
- ✅ Chips coloridos para estágio e atributo
- ✅ Layout responsivo (desktop + mobile)

### ✅ Lógica Evolutiva
- ✅ Grafo de evoluções (evolvesTo/evolvesFrom)
- ✅ Árvore recursiva com limite de 6 níveis
- ✅ Proteção contra loops infinitos
- ✅ Navegação clicável entre Digimon relacionados

## 🚀 Como Usar

### 1. Executar o Projeto
```bash
# O servidor já está rodando em:
http://localhost:5173/
```

### 2. Testar Funcionalidades

#### 📋 Lista de Digimon
- Digite na barra de busca para filtrar
- Clique em qualquer card para ver detalhes
- Veja preview das evoluções nos cards

#### 🔍 Detalhe do Digimon
- Navegue pelas pré-evoluções (coluna esquerda)
- Navegue pelas evoluções (coluna direita)
- Veja a árvore recursiva completa na parte inferior

#### 📁 Importar Dados
- **Importar JSON**: Use o arquivo `exemplo-dados.json` incluído
- **Importar Excel**: Crie uma planilha com as colunas: Number, Image, Name, Stage, Attribute, Evolutions
- **Exportar**: Baixe os dados atuais como JSON

### 3. Estrutura de Dados Excel

Para importar planilhas Excel, use estas colunas:
```
Number | Image | Name | Stage | Attribute | Evolutions | (colunas extras de evolução)
```

**Exemplo:**
```
001 | | Agumon | Rookie | Vaccine | Greymon | Tyrannomon
002 | | Koromon | In-Training | Free | Agumon | Tsunomon
```

## 🎨 Recursos Visuais

- **Estágios**: Fresh (amarelo), Rookie (verde), Champion (azul), Ultimate (roxo), Mega (vermelho)
- **Atributos**: Vaccine (verde), Virus (vermelho), Data (azul), Free (amarelo)
- **Navegação**: Links clicáveis entre Digimon relacionados
- **Responsivo**: Funciona perfeitamente em mobile e desktop

## 🔧 Arquivos Principais

- `src/App.jsx` - Componente principal com roteamento
- `src/data.js` - Dados de exemplo embutidos
- `src/components/Header.jsx` - Cabeçalho com importação/exportação
- `src/components/DigimonList.jsx` - Lista com busca
- `src/components/DigimonDetail.jsx` - Detalhes e árvore evolutiva
- `exemplo-dados.json` - Arquivo de exemplo para importação

## 🌐 Deploy

Para fazer deploy:
```bash
npm run build
# Servir arquivos da pasta dist/
```

## ✨ Destaques Técnicos

- **Zero Backend**: Tudo roda no navegador
- **Offline First**: Funciona sem internet
- **Performance**: Busca instantânea, navegação fluida
- **UX Moderna**: Animações suaves, feedback visual
- **Dados Flexíveis**: Suporte completo a JSON e Excel

---

**🎉 Projeto 100% funcional e pronto para uso!**

Acesse http://localhost:5173/ para começar a explorar a dex evolutiva do Time Strange!
