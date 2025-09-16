# 🌐 Deploy na Netlify - Guia Completo

## ✅ **Netlify (Alternativa Excelente)**

### **Passo 1: Preparar o Projeto**
```bash
# 1. Fazer build do projeto
npm run build

# 2. Verificar se a pasta 'dist' foi criada
ls dist
```

### **Passo 2: Criar Conta na Netlify**
1. Acesse: https://netlify.com
2. Clique em "Sign up"
3. Use sua conta GitHub, Google ou email
4. Confirme o email

### **Passo 3: Deploy Automático**
1. **Conecte seu GitHub:**
   - Faça push do código para GitHub
   - Vá para Netlify → "New site from Git"
   - Selecione seu repositório

2. **Configure o projeto:**
   - Build Command: `npm run build`
   - Publish Directory: `dist`
   - Base Directory: (deixe vazio)

3. **Deploy:**
   - Clique em "Deploy site"
   - Aguarde 2-3 minutos
   - Pronto! Sua app estará online

### **Passo 4: Acessar sua App**
- URL será: `https://seu-projeto.netlify.app`
- Atualizações automáticas a cada push no GitHub

## 🔧 **Configurações Importantes**

### **Arquivo _redirects (criar na pasta public):**
```
/*    /index.html   200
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

## 🎯 **Vantagens da Netlify:**
- ✅ **Gratuito** para projetos pessoais
- ✅ **Deploy automático** do GitHub
- ✅ **HTTPS** automático
- ✅ **CDN global** (rápido no mundo todo)
- ✅ **Formulários** gratuitos
- ✅ **Funções serverless** (opcional)

## 🚀 **Comandos para Deploy:**

### **Opção 1: Deploy via GitHub (Recomendado)**
```bash
# 1. Fazer commit e push
git add .
git commit -m "Deploy para Netlify"
git push origin main

# 2. Ir para Netlify.com e conectar o repositório
# 3. Deploy automático!
```

### **Opção 2: Deploy via Drag & Drop**
```bash
# 1. Build local
npm run build

# 2. Ir para netlify.com
# 3. Arrastar a pasta 'dist' para a área de deploy
# 4. Pronto!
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
- URL pública: `https://seu-projeto.netlify.app`
- App funcionando 100% online
- Atualizações automáticas
- HTTPS seguro
- Rápido no mundo todo

**Netlify é tão fácil quanto a Vercel!** 🚀
