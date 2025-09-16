# 📚 Deploy no GitHub Pages - Guia Completo

## ✅ **GitHub Pages (100% Gratuito)**

### **Passo 1: Preparar o Projeto**
```bash
# 1. Fazer build do projeto
npm run build

# 2. Verificar se a pasta 'dist' foi criada
ls dist
```

### **Passo 2: Configurar GitHub Actions**
Criar arquivo `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Setup Pages
        uses: actions/configure-pages@v4
        
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: './dist'

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### **Passo 3: Configurar GitHub Pages**
1. Vá para seu repositório no GitHub
2. Clique em "Settings"
3. Role até "Pages"
4. Em "Source", selecione "GitHub Actions"
5. Salve

### **Passo 4: Deploy**
```bash
# 1. Fazer commit e push
git add .
git commit -m "Deploy para GitHub Pages"
git push origin main

# 2. Aguardar o GitHub Actions executar
# 3. Sua app estará em: https://seu-usuario.github.io/seu-repositorio
```

## 🔧 **Configurações Importantes**

### **Arquivo vite.config.ts (atualizar):**
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/seu-repositorio/', // Substitua pelo nome do seu repositório
})
```

### **Scripts no package.json:**
```json
{
  "scripts": {
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

## 🎯 **Vantagens do GitHub Pages:**
- ✅ **100% Gratuito** (sem limites)
- ✅ **HTTPS** automático
- ✅ **Deploy automático** via GitHub Actions
- ✅ **Integração perfeita** com GitHub
- ✅ **Domínio personalizado** (opcional)
- ✅ **Controle total** do código

## 🚀 **Comandos para Deploy:**

### **Deploy Completo:**
```bash
# 1. Configurar base no vite.config.ts
# 2. Criar arquivo .github/workflows/deploy.yml
# 3. Fazer commit e push
git add .
git commit -m "Deploy para GitHub Pages"
git push origin main

# 4. Aguardar GitHub Actions
# 5. Acessar: https://seu-usuario.github.io/seu-repositorio
```

## 📱 **Teste Local Antes do Deploy:**
```bash
# Build local
npm run build

# Preview local
npm run preview

# Acesse: http://localhost:4173
```

## 🎉 **Resultado Final:**
- URL pública: `https://seu-usuario.github.io/seu-repositorio`
- App funcionando 100% online
- Deploy automático a cada push
- HTTPS seguro
- 100% gratuito

**GitHub Pages é perfeito para projetos open source!** 🚀
