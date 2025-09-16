# Time Strange — Dex Evolutiva

Uma Single Page Application (SPA) estática para explorar a dex de Digimon do Time Strange, funcionando 100% no cliente sem necessidade de servidor ou banco de dados.

## 🚀 Características

- **100% Client-Side**: Funciona offline, sem backend
- **Roteamento por Hash**: Navegação via `#/` e `#/digimon/NOME`
- **Importação de Dados**: Suporte para JSON e Excel (.xlsx)
- **Persistência Local**: Salva dados no localStorage
- **Design Moderno**: Tema escuro com gradientes e animações
- **Busca Instantânea**: Filtro case-insensitive em tempo real
- **Árvore Evolutiva**: Visualização recursiva com proteção contra loops

## 🛠️ Tecnologias

- **React 18** + **Vite** - Framework e bundler
- **Tailwind CSS** - Estilização
- **SheetJS (xlsx)** - Importação de arquivos Excel
- **Vanilla JavaScript** - Sem dependências externas desnecessárias

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 🎯 Funcionalidades

### Lista de Digimon
- Grid responsivo com cards informativos
- Busca instantânea por nome, estágio, atributo ou número
- Preview das evoluções (primeiras 3 + contador)
- Preview das pré-evoluções (primeiras 2 + contador)
- Badges coloridos para estágio e atributo

### Detalhe do Digimon
- Informações completas com imagem (se disponível)
- Lista de pré-evoluções (evolvesFrom) clicáveis
- Lista de evoluções (evolvesTo) clicáveis
- Árvore recursiva de evoluções com limite de 6 níveis
- Proteção contra loops infinitos

### Importação/Exportação
- **Importar JSON**: Carrega dados de arquivo JSON
- **Importar Excel**: Processa planilha Excel (.xlsx) com aba "Digimon"
- **Exportar JSON**: Baixa dataset atual como data.json
- **Persistência**: Salva automaticamente no localStorage

## 📊 Formato de Dados

```json
{
  "meta": {
    "source_file": "Time Stranger Complete Digimon List.xlsx",
    "sheet": "Digimon",
    "generated_at": "2025-01-15T12:00:00"
  },
  "digimons": [
    {
      "name": "Agumon",
      "number": "001",
      "stage": "Rookie",
      "attribute": "Vaccine",
      "image_url": "",
      "evolvesTo": ["Greymon", "Tyrannomon"],
      "evolvesFrom": ["Koromon"]
    }
  ]
}
```

## 🔧 Processamento de Excel

O sistema processa automaticamente planilhas Excel com as seguintes colunas:
- **Number**: Número do Digimon
- **Image**: URL da imagem
- **Name**: Nome canônico
- **Stage**: Estágio evolutivo
- **Attribute**: Atributo
- **Evolutions**: Colunas de evolução (múltiplas)

### Regras de Parsing
- Separa múltiplos nomes por: `/`, `,`, `;`, `+`, `&` ou `ou`
- Ignora tokens vazios: `-`, `—`, `n/a`, `na`, `none`, `null`, `0`
- Comparação case-insensitive
- Cria grafo reverso automaticamente (evolvesFrom)

## 🎨 Design

- **Tema Escuro**: Gradientes roxos e azuis
- **Cards Interativos**: Hover com elevação e sombras
- **Chips Coloridos**: Badges para estágio e atributo
- **Responsivo**: Funciona em desktop e mobile
- **Animações Suaves**: Transições CSS para melhor UX

## 🌐 Funcionamento Offline

O app funciona completamente offline:
- Dados embutidos em `src/data.js`
- Fallback para dados locais quando não há importação
- Funciona via `file://` sem problemas de CORS
- Persistência local para manter dados entre sessões

## 📱 Navegação

- `#/` - Lista de todos os Digimon
- `#/digimon/NOME` - Detalhes do Digimon específico
- Breadcrumb para navegação fácil
- Botões de voltar e navegação entre Digimon relacionados

## 🔄 Atualizações de Dados

1. **Importar JSON**: Use o botão "Importar JSON" para carregar dados
2. **Importar Excel**: Use o botão "Importar Excel" para processar planilhas
3. **Exportar**: Use "Baixar data.json" para salvar dados atuais
4. **Persistência**: Dados são salvos automaticamente no localStorage

## 🚀 Deploy

Para fazer deploy, basta executar:
```bash
npm run build
```

E servir os arquivos da pasta `dist/` em qualquer servidor web estático ou abrir diretamente no navegador.