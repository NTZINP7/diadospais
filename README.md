# 🎁 Landing Page - Dia dos Pais

Uma página de venda única e otimizada para mobile, estilo TikTok Shop, com tema de Dia dos Pais.

## 📋 Estrutura

```
diadospais/
├── index.html          # Página completa (HTML + CSS + JS inline)
├── assets/
│   └── img/           # Pasta para imagens do produto (opcional)
└── README.md          # Este arquivo
```

## ⚙️ Como Funciona

**Toda a configuração está em um único objeto `CONFIG` no topo do arquivo `index.html`.**

Para criar a página de outro produto, você só precisa:

1. **Duplicar** o arquivo `index.html`
2. **Abrir** a cópia
3. **Trocar** os valores no objeto `CONFIG` (entre as linhas ~8 a ~120)
4. **Salvar** com um novo nome (ex: `kit-cerveja.html`, `relógio.html`)

## 🔧 Campos do CONFIG

### Dados da Loja
```javascript
loja: {
  nome: "Loja do Pai",              // Nome da sua loja
  cnpj: "00.000.000/0000-00",      // CNPJ (aparece no rodapé)
}
```

### Dados do Produto
```javascript
produto: {
  nome: "Kit Churrasco Personalizado",
  subtitulo: "O presente que todo pai churrasqueiro quer",
  descricao: "Um kit completo...",
  imagens: [],  // Deixar vazio = usar placeholder
              // Ou adicionar: ["url1", "url2", "url3"]
}
```

### Preço
```javascript
preco: {
  de: 199.90,           // Preço original (riscado)
  por: 129.90,          // Preço com desconto
  parcelamento: "12x sem juros",
}
```

### Avaliações
```javascript
avaliacoes: {
  nota: 4.9,
  total: 1842,
  vendidos: 5000,
  distribuicao: [
    { estrelas: 5, percentual: 85 },
    // ... mais linhas
  ],
  comentarios: [
    {
      nome: "João S.",
      verificado: true,
      estrelas: 5,
      texto: "Perfeito! Meu pai amou...",
      foto: null,  // Não usar por enquanto
    },
    // ... mais comentários
  ],
}
```

### Estoque
```javascript
estoque: {
  restante: 14,      // Quantas unidades faltam
  total: 50,         // Total de estoque
  vendidosHoje: 8,   // Vendas do dia
}
```

### Prazo de Entrega
```javascript
prazo: {
  limite: "30/07",    // Última data para comprar
  diaPais: "09/08",   // Data do Dia dos Pais
}
```

### Variantes (opcional)
Deixar `null` se não tiver, ou:
```javascript
variantes: {
  titulo: "Tamanho",
  opcoes: ["P", "M", "G"],
}
```

### Benefícios
```javascript
beneficios: [
  {
    icon: "💙",
    titulo: "Presente Único",
    texto: "Personalizável com nome ou mensagem",
  },
  // ... mais 3-4 benefícios
]
```

### FAQ
```javascript
faq: [
  {
    pergunta: "Chega a tempo do Dia dos Pais?",
    resposta: "Sim! Peça até 30/07 e...",
  },
  // ... mais perguntas
]
```

### Emocional (Texto da Seção Azul)
```javascript
emocional: {
  titulo: "Um Presente que Diz Mais que Palavras",
  texto: "Dia dos Pais é hora de celebrar quem...",
}
```

### Checkout
```javascript
checkout: {
  tipo: "demo",  // "demo", "whatsapp", ou "link"
  numero: "5513981753425",  // Para WhatsApp: DDD + número (sem símbolos)
  link: "",      // Para modo link: URL de redirecionamento
}
```

## 🖼️ Imagens do Produto

### Opção 1: Usando Placeholder (Padrão)
Deixe `CONFIG.produto.imagens: []` vazio. A página usará imagens placeholder automaticamente.

### Opção 2: Usando URLs Reais
Adicione URLs de imagem diretas:
```javascript
imagens: [
  "https://exemplo.com/foto1.jpg",
  "https://exemplo.com/foto2.jpg",
  "https://exemplo.com/foto3.jpg",
]
```

### Opção 3: Imagens Locais (Recomendado para Vercel)
1. Baixe as imagens e salve em `assets/img/`
2. Use caminhos relativos:
```javascript
imagens: [
  "assets/img/foto1.jpg",
  "assets/img/foto2.jpg",
  "assets/img/foto3.jpg",
]
```

## 🎨 Cores (Personalizável)

As cores estão definidas no topo do CSS:
```css
:root {
  --azul-marinho: #0F2A43;      /* Azul escuro da marca */
  --azul-vibrante: #2563EB;     /* Azul dos botões */
  --dourado: #E8A93C;           /* Destaque de oferta */
  --creme: #F7F4EE;             /* Fundo da página */
  --verde: #16A34A;             /* Selos de confiança */
  /* ... mais cores */
}
```

Mudar as cores é bem simples: basta editar esses valores hexadecimais.

## 🚀 Fazer Upload na Vercel

### 1. Criar Repositório Git
```bash
cd diadospais
git init
git add -A
git commit -m "Landing page Dia dos Pais"
```

### 2. Fazer Push no GitHub
```bash
git remote add origin https://github.com/SEUNOME/diadospais
git branch -M main
git push -u origin main
```

### 3. Conectar no Vercel
- Ir em [vercel.com](https://vercel.com)
- Clicar "New Project"
- Selecionar o repositório
- Clicar "Deploy"

**Pronto! Sua página estará em:** `https://diadospais-xxxx.vercel.app`

## 📱 Funcionalidades

✅ **Mobile-first**: Otimizado para celular  
✅ **Responsivo**: Funciona em desktop também  
✅ **Sem dependências**: Apenas HTML/CSS/JS puro  
✅ **Rápido**: Carrega em ~2s mesmo em 3G  
✅ **Modal de checkout**: Coleta dados sem sair da página  
✅ **3 Modos de checkout**:
  - `demo`: Mostra tela de sucesso (com número de pedido)
  - `whatsapp`: Abre conversa no WhatsApp pré-preenchida
  - `link`: Redireciona para seu checkout de pagamento

## 🔐 Checkout - Integrando com Toutlissie

**Por enquanto**, o checkout está em modo `demo` (mostra sucesso).

Para integrar com o **sistema de pagamento do Toutlissie**:
1. Mudar `checkout.tipo` para `"link"`
2. Adicionar a URL do seu checkout:
   ```javascript
   checkout: {
     tipo: "link",
     link: "https://checkout.toutlissie.com/...",
   }
   ```

Quando o cliente clicar em "Comprar", será levado para seu checkout real.

## 📞 Suporte & Customização

A página inclui:
- Barra de oferta no topo
- Header sticky com preço
- Galeria de fotos (com miniaturas)
- Preço, desconto, parcelamento
- Urgência honesta (prazo real)
- Estoque em tempo real
- Avaliações e comentários
- Benefícios em cards
- Seção emocional
- Detalhe do produto
- FAQ (accordion)
- Garantia de 7 dias
- CTA final
- Rodapé com selos
- Barra fixa mobile (preço + botão)

**Tudo editorável via CONFIG!** 🎯

---

**Última atualização:** 2024-07-20  
**Versão:** 1.0
