# 📝 Exemplo: Como Criar Página de Outro Produto

## Passo 1: Duplicar o Arquivo
```bash
cp index.html relojio-inteligente.html
```

## Passo 2: Abrir a Cópia e Trocar o CONFIG

### Exemplo: Relógio Inteligente para Pai

```javascript
const CONFIG = {
  // Dados da Loja (mesmos)
  loja: {
    nome: "Loja do Pai",
    cnpj: "00.000.000/0000-00",
  },

  // Dados do Produto (NOVO)
  produto: {
    nome: "Relógio Inteligente Esportivo",
    subtitulo: "Monitora tudo que um pai ativo precisa",
    descricao: "Relógio com GPS, monitor cardíaco, resistência à água até 50m. Acompanha seu pai em corridas, natação e dia a dia. Bateria que dura 7 dias.",
    imagens: [
      "https://exemplo.com/relogio1.jpg",
      "https://exemplo.com/relogio2.jpg",
      "https://exemplo.com/relogio3.jpg",
    ],
  },

  // Preço (NOVO)
  preco: {
    de: 599.90,
    por: 349.90,
    parcelamento: "6x sem juros",
  },

  // Avaliações (NOVO)
  avaliacoes: {
    nota: 4.8,
    total: 2341,
    vendidos: 8500,
    distribuicao: [
      { estrelas: 5, percentual: 82 },
      { estrelas: 4, percentual: 12 },
      { estrelas: 3, percentual: 4 },
      { estrelas: 2, percentual: 1 },
      { estrelas: 1, percentual: 1 },
    ],
    comentarios: [
      {
        nome: "Ricardo P.",
        verificado: true,
        estrelas: 5,
        texto: "Excelente! Meu pai adora. Muito preciso, bateria dura bastante.",
        foto: null,
      },
      {
        nome: "Lucas F.",
        verificado: true,
        estrelas: 5,
        texto: "Ajuda meu pai a acompanhar a saúde. Muito bom custo-benefício!",
        foto: null,
      },
      {
        nome: "André S.",
        verificado: true,
        estrelas: 4,
        texto: "Bom relógio, chegou rápido. Apenas o tamanho é um pouco grande.",
        foto: null,
      },
    ],
  },

  // Estoque (NOVO)
  estoque: {
    restante: 9,
    total: 50,
    vendidosHoje: 12,
  },

  // Prazo (NOVO)
  prazo: {
    limite: "02/08",
    diaPais: "09/08",
  },

  // Variantes (NOVO)
  variantes: {
    titulo: "Cor",
    opcoes: ["Preto", "Azul Marinho", "Cinza"],
  },

  // Benefícios (NOVO)
  beneficios: [
    {
      icon: "❤️",
      titulo: "Monitora Saúde",
      texto: "Acompanha frequência cardíaca, sono e passos",
    },
    {
      icon: "🌍",
      titulo: "GPS Integrado",
      texto: "Rastreia rotas de corrida e trilhas com precisão",
    },
    {
      icon: "💪",
      titulo: "Resistente",
      texto: "À prova d'água até 50m. Aguenta o tranco",
    },
    {
      icon: "🔋",
      titulo: "Bateria Potente",
      texto: "7 dias de autonomia com carga completa",
    },
  ],

  // FAQ (NOVO)
  faq: [
    {
      pergunta: "Chega a tempo do Dia dos Pais?",
      resposta: "Sim! Peça até 02/08 e entregamos antes do Dia dos Pais (09/08).",
    },
    {
      pergunta: "Funciona com qual smartphone?",
      resposta: "Compatível com iOS e Android. App disponível em ambas as lojas.",
    },
    {
      pergunta: "Quanto tempo dura a bateria?",
      resposta: "Com uso normal, dura 7 dias. Carregamento via USB-C (leva ~1h).",
    },
    {
      pergunta: "É à prova de água?",
      resposta: "Sim! Resistente até 50m. Seguro para nadar e tomar banho.",
    },
    {
      pergunta: "Acompanha pulseira extra?",
      resposta: "Sim, vem com 2 pulseiras intercambiáveis no kit.",
    },
  ],

  // Emocional (NOVO)
  emocional: {
    titulo: "Acompanhe Cada Momento Importante",
    texto: "Um relógio que cuida da saúde do seu pai enquanto ele segue vivendo intensamente. Seja monitorando aquela corrida matinal ou acompanhando os batimentos no dia a dia, cada detalhe importa. Um presente que diz 'cuido de você'.",
  },

  // Checkout (MESMO)
  checkout: {
    tipo: "demo",
    numero: "5513981753425",
    link: "",
  },
};
```

## Passo 3: Salvar com Novo Nome
```bash
mv relojio-inteligente.html relogio-inteligente.html
git add relogio-inteligente.html
git commit -m "Add página do Relógio Inteligente"
```

## 🎯 Rápido & Fácil!

Só foram **alterados** esses campos no CONFIG:
- ✏️ `produto` (nome, subtítulo, descrição, imagens)
- ✏️ `preco` (de, por, parcelamento)
- ✏️ `avaliacoes` (nota, total, comentários)
- ✏️ `estoque` (restante, vendidos hoje)
- ✏️ `prazo` (data limite)
- ✏️ `variantes` (se aplicável)
- ✏️ `beneficios` (4 cards customizados)
- ✏️ `faq` (perguntas frequentes)
- ✏️ `emocional` (texto emocional)

**Tudo mais** (header, footer, design, cores, checkout) **continua igual!**

## 💡 Dicas

1. **Imagens**: 
   - Se não tiver URLs reais, deixe `imagens: []`
   - A página automaticamente usa placeholder
   - Depois você substitui pelas reais

2. **Preço**: 
   - Calcule o desconto em % → coloque em `de` e `por`
   - A página calcula automaticamente o percentual

3. **Avaliações**: 
   - Use dados reais de clientes satisfeitos
   - A página calcula as estrelas automaticamente

4. **FAQ**: 
   - A 1ª pergunta já está pronta para "Chega a tempo do Dia dos Pais?"
   - Adicione suas perguntas específicas do produto

5. **Variantes**: 
   - Deixe `null` se o produto não tiver opções
   - Senão, adicione uma lista de opções

---

**Pronto para criar quantas páginas precisar!** 🚀
