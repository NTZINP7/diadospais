# ⚡ Quick Start - Comece em 2 Minutos

## 1. Abrir a Página

Abra `index.html` no navegador (vai funcionar 100%):
```bash
# No Linux/Mac:
open index.html

# No Windows:
start index.html

# Ou apenas clique 2x no arquivo
```

## 2. Customizar para Seu Produto

Edite o **CONFIG** no topo do `index.html`:

```javascript
const CONFIG = {
  loja: {
    nome: "MUDE AQUI",        // Seu nome
    cnpj: "MUDE AQUI",        // Seu CNPJ
  },
  produto: {
    nome: "MUDE AQUI",        // Nome do produto
    subtitulo: "MUDE AQUI",   // Subtítulo
    descricao: "MUDE AQUI",   // Descrição
    imagens: [],              // Ou adicione URLs de imagens
  },
  preco: {
    de: 199.90,               // Preço original
    por: 129.90,              // Preço com desconto
    parcelamento: "12x",      // Parcelamento
  },
  // ... outros campos
}
```

Veja **[README.md](README.md)** para todos os campos.

## 3. Testar o Checkout

1. Role a página até ver o botão "COMPRAR AGORA"
2. Clique no botão
3. Preencha os dados (qualquer coisa funciona em modo `demo`)
4. Clique em "Confirmar Pedido"
5. Veja a tela de sucesso! ✅

## 4. Deploy na Vercel

### Opção A: Sem Git
1. Acesse [vercel.com](https://vercel.com)
2. Clique "Import Project"
3. "From Git Repository"
4. Cole: `https://github.com/SEU-USUARIO/diadospais`

### Opção B: Com Git (Recomendado)

```bash
cd diadospais

# Iniciar Git
git init
git add -A
git commit -m "Landing page Dia dos Pais"

# Criar repositório no GitHub
# (github.com → New Repository → diadospais)

git remote add origin https://github.com/SEU-USUARIO/diadospais
git branch -M main
git push -u origin main

# Depois acesse vercel.com e clique "New Project"
# Selecione o repositório diadospais → Deploy
```

**Sua página estará em:** `https://diadospais-xxxxx.vercel.app` 🚀

## 5. Criar Página de Outro Produto

Copie `index.html` e mude só o **CONFIG**:

```bash
cp index.html relógio-inteligente.html
# Abra relógio-inteligente.html, mude o CONFIG, salve
git add relógio-inteligente.html
git commit -m "Add Relógio Inteligente"
git push
```

Veja **[EXEMPLO-OUTRO-PRODUTO.md](EXEMPLO-OUTRO-PRODUTO.md)** para detalhes.

## 📊 Checklist de Customização

Antes de fazer deploy, certifique-se de:

- [ ] Mudou `CONFIG.loja.nome` e `CNPJ`
- [ ] Mudou `CONFIG.produto` (nome, subtítulo, descrição)
- [ ] Ajustou `CONFIG.preco` (preço real)
- [ ] Ajustou `CONFIG.avaliacoes` (notas reais)
- [ ] Mudou `CONFIG.estoque` (quantidade real)
- [ ] Mudou `CONFIG.prazo` (datas reais)
- [ ] Ajustou `CONFIG.beneficios` (4 diferenciais do seu produto)
- [ ] Preencheu `CONFIG.faq` (perguntas dos seus clientes)
- [ ] Mudou `CONFIG.emocional` (texto que conecta com o pai)
- [ ] Decidiu `CONFIG.checkout.tipo` (demo / whatsapp / link)
- [ ] Se tiver imagens reais, atualizou `CONFIG.produto.imagens`

## 🎨 Customizações Avançadas

### Trocar Cores
Abra `index.html`, procure por `:root {` e mude os valores hex:
```css
:root {
  --azul-marinho: #0F2A43;      ← mude aqui
  --azul-vibrante: #2563EB;     ← ou aqui
  --dourado: #E8A93C;           ← ou aqui
  /* ... */
}
```

### Remover Seção FAQ
Procure `<section class="faq">` e delete o bloco inteiro.

### Trocar Fonts
Procure no `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:wght@600;700&display=swap" rel="stylesheet">
```
Mude `Inter` e `Fraunces` por outras fontes do Google Fonts.

## 📱 Checklist Mobile

Abra em um celular e verifique:

- [ ] Texto legível (não muito pequeno)
- [ ] Botões dão pra clicar (não muito pequenos)
- [ ] Imagens carregam (sem quebrar)
- [ ] Barra fixa inferior aparece ao rolar
- [ ] Modal de checkout abre completo
- [ ] Inputs do formulário funcionam bem

## 🔗 Integrar Checkout Real

### WhatsApp
```javascript
checkout: {
  tipo: "whatsapp",
  numero: "5513981753425",  // DDD + número (sem símbolos)
  link: "",
}
```

### Link Externo (seu checkout de pagamento)
```javascript
checkout: {
  tipo: "link",
  numero: "",
  link: "https://seu-checkout.com/diadospais",
}
```

A página passa automaticamente: nome, telefone, CEP, endereço, quantidade, total.

## 🆘 Troubleshooting

### "Página não carrega"
→ Verifique se o arquivo `index.html` existe e está no lugar certo

### "Imagens não aparecem"
→ Deixe `CONFIG.produto.imagens: []` (vai usar placeholder)  
→ Ou adicione URLs HTTPS válidas

### "Checkout não funciona"
→ Preencha todos os campos do formulário corretamente  
→ Abra o console (F12) e veja se há erros

### "Design estranho no celular"
→ Abra em navegação privada (mode incógnito)  
→ Limpe cache: Ctrl+Shift+Delete

## 📚 Documentação Completa

Veja **[README.md](README.md)** para guia completo de todos os campos.

---

**Suporte:** Abra uma issue ou edit direto no repositório! 🎯
