# 🚀 Deploy na Vercel - Guia Completo

## ✅ **Vercel (Recomendado - Mais Fácil)**

### **Passo 1: Preparar o Projeto**
```bash
# 1. Fazer build do projeto
npm run build

# 2. Verificar se a pasta 'dist' foi criada
ls dist
```

### **Passo 2: Criar Conta na Vercel**
1. Acesse: https://vercel.com
2. Clique em "Sign Up"
3. Use sua conta GitHub, Google ou email
4. Confirme o email

### **Passo 3: Deploy Automático**
1. **Conecte seu GitHub:**
   - Faça push do código para GitHub
   - Vá para Vercel → "New Project"
   - Selecione seu repositório

2. **Configure o projeto:**
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **Deploy:**
   - Clique em "Deploy"
   - Aguarde 2-3 minutos
   - Pronto! Sua app estará online

### **Passo 4: Acessar sua App**
- URL será: `https://seu-projeto.vercel.app`
- Atualizações automáticas a cada push no GitHub

## 🔧 **Configurações Importantes**

### **Arquivo vercel.json (já criado):**
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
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

## 🎯 **Vantagens da Vercel:**
- ✅ **Gratuito** para projetos pessoais
- ✅ **Deploy automático** do GitHub
- ✅ **HTTPS** automático
- ✅ **CDN global** (rápido no mundo todo)
- ✅ **Domínio personalizado** (opcional)
- ✅ **Zero configuração** necessária

## 🚀 **Comandos para Deploy:**

### **Opção 1: Deploy via GitHub (Recomendado)**
```bash
# 1. Fazer commit e push
git add .
git commit -m "Deploy para Vercel"
git push origin main

# 2. Ir para Vercel.com e conectar o repositório
# 3. Deploy automático!
```

### **Opção 2: Deploy via CLI da Vercel**
```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Fazer login
vercel login

# 3. Deploy
vercel

# 4. Seguir as instruções no terminal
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
- URL pública: `https://seu-projeto.vercel.app`
- App funcionando 100% online
- Atualizações automáticas
- HTTPS seguro
- Rápido no mundo todo

**Siga estes passos e sua app estará online em 5 minutos!** 🚀
