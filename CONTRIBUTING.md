# 🤝 Guia de Contribuição

Obrigado por considerar contribuir com o Ultimate Creative Studio! 🚀

## 📋 Como Contribuir

### 🐛 Reportando Bugs

1. Verifique se o bug já foi reportado em [Issues](https://github.com/SEU-USUARIO/ultimate-creative-studio/issues)
2. Se não, crie uma nova issue com:
   - Descrição clara do problema
   - Passos para reproduzir
   - Comportamento esperado vs atual
   - Screenshots (se aplicável)
   - Ambiente (browser, OS, versão)

### 💡 Sugerindo Melhorias

1. Abra uma issue com a label "enhancement"
2. Descreva a funcionalidade desejada
3. Explique o caso de uso
4. Forneça exemplos se possível

### 🔧 Submetendo Código

1. **Fork** o repositório
2. **Clone** seu fork:
   ```bash
   git clone https://github.com/SEU-USUARIO/ultimate-creative-studio.git
   cd ultimate-creative-studio
   ```

3. **Crie uma branch** para sua feature:
   ```bash
   git checkout -b feature/nome-da-feature
   ```

4. **Faça suas alterações**:
   - Siga o estilo de código existente
   - Adicione testes se aplicável
   - Atualize a documentação

5. **Commit** suas mudanças:
   ```bash
   git add .
   git commit -m "feat: descrição clara da mudança"
   ```

   Use conventional commits:
   - `feat:` nova funcionalidade
   - `fix:` correção de bug
   - `docs:` mudanças na documentação
   - `style:` formatação, ponto e vírgula, etc.
   - `refactor:` refatoração de código
   - `test:` adicionando testes
   - `chore:` manutenção

6. **Push** para sua branch:
   ```bash
   git push origin feature/nome-da-feature
   ```

7. **Abra um Pull Request** no GitHub

## 🎨 Estilo de Código

### TypeScript
- Use TypeScript para todos os arquivos novos
- Evite `any` quando possível
- Documente funções complexas com JSDoc

### React
- Use componentes funcionais
- Prefira hooks (useState, useEffect, useRef)
- Mantenha componentes pequenos e focados

### CSS
- Use Tailwind CSS
- Prefira classes utilitárias
- Mantenha consistência visual

### Commits
```bash
# Bom
feat: adicionar demo de geração procedural
fix: corrigir animação do GSAP
docs: atualizar README com novas bibliotecas

# Ruim
atualizei coisas
fix bug
mudanças
```

## 🧪 Testando

Antes de submeter um PR:

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Verificar tipos
npx tsc --noEmit
```

## 📚 Adicionando Novas Bibliotecas

Se você quer adicionar uma nova biblioteca:

1. **Verifique** se já não existe uma similar
2. **Justifique** por que é necessária
3. **Crie um demo** funcional em `src/components/demos/`
4. **Atualize** o `LIBRARIES.md` com documentação
5. **Adicione** ao `package.json`
6. **Teste** o build

Exemplo de estrutura:
```typescript
// src/components/demos/NovaBibliotecaDemo.tsx
import { useEffect, useRef } from "react";

export default function NovaBibliotecaDemo() {
  // Implementação
  return <div>...</div>;
}
```

## 🌟 Áreas que Precisam de Ajuda

- [ ] Mais demos para bibliotecas existentes
- [ ] Testes automatizados
- [ ] Documentação em outros idiomas
- [ ] Otimização de performance
- [ ] Acessibilidade (a11y)
- [ ] Responsividade mobile
- [ ] Novas integrações de bibliotecas

## 💬 Comunidade

- Abra issues para discussões
- Seja respeitoso e construtivo
- Ajude outros contribuidores

## 📄 Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a licença MIT do projeto.

---

**Obrigado por contribuir! ❤️**
