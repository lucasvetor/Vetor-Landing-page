# Vetor - Landing Page

Landing page premium para a Vetor, agência de automação com IA. Construída com React, TypeScript, Tailwind CSS e Framer Motion para alcançar qualidade visual de nível Awwwards.

## 🚀 Tecnologias

- **React 18** - Biblioteca UI
- **TypeScript** - Type safety
- **Vite** - Build tool e dev server
- **Tailwind CSS 3.4** - Utility-first CSS
- **Framer Motion 11** - Animações avançadas
- **Lucide React** - Ícones modernos

## ✨ Características

### Design Premium
- **Aurora Gradient Background** - Orbs animados com gradientes radiais
- **Glassmorphism** - Efeitos de vidro com backdrop blur
- **Magnetic Glow Effects** - Botões com efeito magnético que seguem o mouse
- **Micro-animations** - Transições suaves em todos os elementos

### Seções
1. **Hero** - Headline impactante com background aurora animado
2. **Trust Signals** - Marquee infinito com logos de tecnologias
3. **Bento Grid** - Grid assimétrico com cards de serviços animados
4. **ROI Calculator** - Calculadora interativa com atualização em tempo real
5. **Footer** - Seção minimalista com CTA e links sociais

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Executar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build de produção
npm run preview
```

## 🎨 Paleta de Cores

- **Background**: `bg-black` / `bg-slate-950` (Obsidian Deep)
- **Accents**: 
  - Electric Indigo: `#6366f1`
  - Electric Cyan: `#06b6d4`
  - Purple: `#8b5cf6`
- **Glass Effects**: `bg-white/5` com `backdrop-blur-xl`

## 🏗️ Estrutura do Projeto

```
vetor-landing/
├── src/
│   ├── components/
│   │   ├── ui/              # Componentes base
│   │   │   ├── Button.tsx   # Botão com efeito magnético
│   │   │   ├── Card.tsx     # Card glassmórfico
│   │   │   └── Badge.tsx    # Badge com gradiente
│   │   └── sections/        # Seções da página
│   │       ├── Hero.tsx
│   │       ├── TrustSignals.tsx
│   │       ├── BentoGrid.tsx
│   │       ├── ROICalculator.tsx
│   │       └── Footer.tsx
│   ├── lib/
│   │   └── utils.ts         # Utilitários (cn helper)
│   ├── App.tsx              # Componente principal
│   ├── main.tsx             # Entry point
│   └── index.css            # Estilos globais
├── index.html
├── tailwind.config.js       # Configuração Tailwind customizada
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## 🎯 Componentes Principais

### Button
Botão premium com:
- Efeito de glow magnético que segue o cursor
- Gradient border animado no hover
- Variantes: primary, secondary, ghost
- Tamanhos: sm, md, lg

### Card
Card glassmórfico com:
- Backdrop blur e bordas semi-transparentes
- Hover scale animation
- Suporte para Bento grid (large, tall, wide)

### ROI Calculator
Calculadora interativa com:
- 3 sliders customizados (funcionários, custo/hora, horas manuais)
- Cálculo em tempo real
- Animações nos números ao atualizar
- Métricas adicionais (horas economizadas, ROI estimado)

## 🌟 Animações

- **Aurora Orbs**: 3 orbs com movimento infinito suave (20-25s)
- **Marquee**: Loop infinito sem quebras (30s)
- **Hover Effects**: Scale 1.02 em cards e botões
- **Scroll Indicator**: Bounce animation
- **Number Transitions**: Scale + opacity ao atualizar valores

## 📱 Responsividade

- Mobile: 320px - 768px
- Tablet: 768px - 1024px
- Desktop: 1024px+

Bento Grid adapta de 3 colunas (desktop) para 1 coluna (mobile).

## 🚀 Deploy

Para fazer deploy, execute:

```bash
npm run build
```

Os arquivos otimizados estarão na pasta `dist/`. Faça upload para qualquer serviço de hospedagem estática (Vercel, Netlify, etc.).

## 📄 Licença

© 2026 Vetor. Todos os direitos reservados.
