# 🚀 Como Publicar no GitHub

Este guia vai te ajudar a criar o repositório no GitHub e fazer o push do projeto.

## 📋 Pré-requisitos

1. **Conta no GitHub**: [github.com](https://github.com) (gratuita)
2. **Git instalado**: [git-scm.com](https://git-scm.com/downloads)
3. **GitHub CLI** (opcional): [cli.github.com](https://cli.github.com)

---

## 🎯 Método 1: Usando GitHub CLI (Recomendado)

### 1. Instalar GitHub CLI

**macOS:**
```bash
brew install gh
```

**Windows:**
```bash
winget install --id GitHub.cli
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt install gh

# Fedora
sudo dnf install gh
```

### 2. Autenticar

```bash
gh auth login
```

Siga as instruções para autenticar.

### 3. Criar Repositório e Fazer Push

```bash
# Inicializar git (se ainda não fez)
git init

# Adicionar todos os arquivos
git add .

# Primeiro commit
git commit -m "feat: Ultimate Creative Studio - 30+ bibliotecas para criação multimídia"

# Criar repositório no GitHub e fazer push
gh repo create ultimate-creative-studio --public --source=. --push
```

**Pronto!** 🎉 Seu repositório está no ar!

---

## 🎯 Método 2: Usando Interface Web do GitHub

### 1. Criar Repositório no GitHub

1. Acesse [github.com/new](https://github.com/new)
2. Preencha:
   - **Repository name**: `ultimate-creative-studio`
   - **Description**: `Pipeline profissional completo com 30+ bibliotecas para criação multimídia no browser`
   - **Public** (ou Private se preferir)
   - **NÃO** marque "Add a README" (já temos um)
3. Clique em **Create repository**

### 2. Fazer Push Local

Abra o terminal na pasta do projeto:

```bash
# Inicializar git
git init

# Adicionar todos os arquivos
git add .

# Primeiro commit
git commit -m "feat: Ultimate Creative Studio - 30+ bibliotecas para criação multimídia"

# Adicionar remote
git remote add origin https://github.com/SEU-USUARIO/ultimate-creative-studio.git

# Renomear branch principal
git branch -M main

# Fazer push
git push -u origin main
```

**Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub!**

---

## 🎯 Método 3: Usando VS Code

1. Abra o projeto no VS Code
2. Clique no ícone de **Source Control** (Ctrl+Shift+G)
3. Clique em **Initialize Repository**
4. Digite a mensagem do commit: `feat: Ultimate Creative Studio`
5. Clique em **✓ Commit**
6. Clique em **Publish Branch**
7. Selecione **Publish to GitHub**
8. Escolha **Create private/public repository**
9. Digite o nome: `ultimate-creative-studio`
10. Clique em **Create**

**Pronto!** 🎉

---

## 📝 Estrutura do Repositório

Seu repositório terá esta estrutura:

```
ultimate-creative-studio/
├── README.md              # Documentação principal
├── LIBRARIES.md           # Documentação das bibliotecas
├── CONTRIBUTING.md        # Guia de contribuição
├── .gitignore            # Ignorar arquivos
├── package.json          # Dependências
├── tsconfig.json         # Configuração TypeScript
├── vite.config.js        # Configuração Vite
├── src/
│   ├── App.tsx           # Componente principal
│   ├── main.tsx          # Entry point
│   ├── index.css         # Estilos globais
│   ├── components/
│   │   └── demos/        # 15 demos interativas
│   │       ├── WebLLMDemo.tsx
│   │       ├── ProceduralDemo.tsx
│   │       ├── D3Demo.tsx
│   │       ├── OpenTypeDemo.tsx
│   │       └── ... (mais 11 demos)
│   ├── hooks/
│   │   └── useVideoAnalysis.ts
│   └── utils/
│       ├── frameExtractor.ts
│       ├── transcriber.ts
│       ├── imageAnalyzer.ts
│       └── subtitleParser.ts
└── public/               # Assets estáticos
```

---

## 🔧 Comandos Úteis do Git

### Ver status
```bash
git status
```

### Adicionar mudanças
```bash
git add .                    # Tudo
git add README.md           # Arquivo específico
```

### Commit
```bash
git commit -m "feat: nova funcionalidade"
```

### Push
```bash
git push                     # Push normal
git push -u origin main      # Primeiro push
```

### Pull (atualizar)
```bash
git pull
```

### Ver histórico
```bash
git log                      # Histórico completo
git log --oneline           # Histórico resumido
```

### Branches
```bash
git branch                   # Listar branches
git checkout -b feature/nova # Criar e mudar para nova branch
git merge feature/nova       # Merge de branch
```

---

## 📊 Tamanho do Repositório

**Atenção:** O `node_modules/` tem ~2GB e NÃO deve ser enviado para o GitHub!

O `.gitignore` já está configurado para ignorar:
- ✅ `node_modules/`
- ✅ `dist/` (build)
- ✅ Arquivos de modelo (.onnx, .bin)
- ✅ Arquivos de mídia grandes

**Tamanho estimado do repositório:** ~10-50MB (sem node_modules)

---

## 🚨 Problemas Comuns

### "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/SEU-USUARIO/ultimate-creative-studio.git
```

### "Updates were rejected because the remote contains work"
```bash
git pull origin main --rebase
git push origin main
```

### Arquivos muito grandes
```bash
# Verificar tamanho
git count-objects -vH

# Remover arquivos grandes do histórico
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch ARQUIVO_GRANDE" \
  --prune-empty --tag-name-filter cat -- --all
```

### node_modules sendo trackeado
```bash
# Remover do git (mas manter local)
git rm -r --cached node_modules
git commit -m "chore: remover node_modules do tracking"
git push
```

---

## 🎉 Depois do Push

### 1. Verificar o Repositório

Acesse: `https://github.com/SEU-USUARIO/ultimate-creative-studio`

### 2. Adicionar Tópicos (Topics)

No GitHub, clique em **About** → **Manage topics** e adicione:
```
react
typescript
vite
webgpu
ai
animation
3d
audio
vfx
creative-coding
```

### 3. Configurar GitHub Pages (Opcional)

Para hospedar o site gratuitamente:

```bash
# Instalar gh-pages
npm install -D gh-pages
```

Adicione ao `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

Deploy:
```bash
npm run deploy
```

Seu site estará em: `https://SEU-USUARIO.github.io/ultimate-creative-studio/`

### 4. Compartilhar

Compartilhe seu projeto:
- Twitter/X
- LinkedIn
- Reddit (r/webdev, r/reactjs)
- Discord communities
- Hacker News

---

## 📞 Suporte

Se tiver problemas:
1. Verifique a [documentação do Git](https://git-scm.com/doc)
2. Verifique a [documentação do GitHub](https://docs.github.com)
3. Abra uma issue no próprio repositório

---

**Boa sorte com seu projeto! 🚀❤️**
