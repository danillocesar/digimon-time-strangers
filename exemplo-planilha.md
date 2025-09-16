# 📊 Exemplo de Planilha Excel para Importação

## Estrutura da Planilha

Para importar dados com imagens, organize sua planilha Excel com as seguintes colunas:

| Number | Image | Name | Stage | Attribute | Evolutions | Unnamed: 6 | Unnamed: 7 | Unnamed: 8 |
|--------|-------|------|-------|-----------|------------|------------|------------|------------|
| 001 | https://exemplo.com/agumon.jpg | Agumon | Rookie | Vaccine | Greymon | Tyrannomon | | |
| 002 | https://exemplo.com/koromon.jpg | Koromon | In-Training | Free | Agumon | Tsunomon | | |
| 003 | https://exemplo.com/greymon.jpg | Greymon | Champion | Vaccine | MetalGreymon | SkullGreymon | | |

## 🔍 Detecção Automática de Colunas

O importador detecta automaticamente as colunas baseado nos nomes dos cabeçalhos:

### ✅ Colunas Suportadas:
- **Name**: `name`, `nome`, `Name`, `Nome`
- **Number**: `number`, `numero`, `Number`, `Numero`
- **Stage**: `stage`, `estagio`, `Stage`, `Estagio`
- **Attribute**: `attribute`, `atributo`, `Attribute`, `Atributo`
- **Image**: `image`, `img`, `url`, `foto`, `picture`, `link`, `Image`, `Img`, `URL`, `Foto`
- **Evolutions**: `evolutions`, `evolucoes`, `Evolutions`, `Evolucoes`

### 🖼️ Formatos de URL Suportados:
- **HTTP/HTTPS**: `https://exemplo.com/imagem.jpg`
- **Caminhos relativos**: `/images/digimon.jpg`
- **Data URLs**: `data:image/jpeg;base64,...`
- **Arquivos locais**: `imagem.jpg`, `pasta/imagem.png`

## 📝 Dicas para Importação:

1. **Primeira linha**: Sempre use cabeçalhos descritivos
2. **Imagens**: Use URLs completas ou caminhos relativos válidos
3. **Evoluções**: Separe múltiplas evoluções com `/`, `,`, `;`, `+`, `&` ou `ou`
4. **Dados vazios**: Use `-`, `—`, `n/a`, `na`, `none`, `null`, `0` para campos vazios
5. **Nomes**: Mantenha consistência nos nomes dos Digimon

## 🚀 Como Usar:

1. Crie sua planilha Excel com a estrutura acima
2. Salve como `.xlsx` ou `.xls`
3. No app, clique em "Importar Excel"
4. Selecione sua planilha
5. As imagens aparecerão automaticamente nos cards!

## ✨ Funcionalidades do Importador:

- **Detecção inteligente** de colunas
- **Validação de URLs** de imagem
- **Fallback automático** para imagens quebradas
- **Logs detalhados** no console do navegador
- **Processamento de evoluções** múltiplas
- **Criação automática** do grafo reverso
