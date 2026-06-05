# Joana · Controle de Cartão

Dashboard pessoal para controle de fatura do cartão Santander Unique.

## Arquivos

```
fatura-app/
├── index.html   — estrutura do app
├── style.css    — visual (tema escuro editorial)
├── app.js       — toda a lógica
├── data.js      — seus lançamentos + projeção de parcelas
└── README.md    — este arquivo
```

## Como rodar localmente

Só abrir o `index.html` no browser. Não precisa de servidor.

## Como publicar gratuitamente

### Opção 1 — Netlify Drop (mais fácil, 1 minuto)
1. Acesse https://app.netlify.com/drop
2. Arraste a pasta `fatura-app/` para a área indicada
3. Pronto! Você recebe uma URL tipo `https://nome-aleatorio.netlify.app`

### Opção 2 — GitHub Pages
1. Crie um repositório no GitHub (pode ser privado)
2. Suba os 4 arquivos para ele
3. Vá em Settings → Pages → Branch: main → / (root)
4. URL: `https://seuusuario.github.io/nome-do-repo`

### Opção 3 — Vercel
1. Instale: `npm i -g vercel`
2. Na pasta do projeto: `vercel --prod`
3. Segue o wizard e recebe a URL

## Como importar nova fatura todo mês

Na aba **Importar**, cole os lançamentos no formato CSV:

```
data,descricao,categoria,tipo,valor
29/04,ZONA SUL FL 27,Alimentação,Despesa,94.55
22/02,VIVARA LEB,Moda/Acessórios,Parcelado,217.00
```

**Categorias disponíveis:**
- Alimentação
- Saúde/Beleza
- Moda/Acessórios
- Transporte/Viagem
- Streaming/Apps
- Casa/Outros
- Pet
- Esporte/Lazer
- Serviços digitais
- Telefonia/Internet

Os dados ficam salvos no localStorage do navegador.

## Como atualizar o fluxo de parcelas

Edite o arquivo `data.js`:
- Em `LANCAMENTOS_BASE`: adicione os novos lançamentos da fatura
- Em `PARCELAS_FUTURAS`: atualize as parcelas futuras (decremente `meses` a cada mês)
- Em `RECORRENTES_MENSAIS`: ajuste as estimativas conforme seu comportamento

---
Feito com ❤ para o Cartão Santander Unique · fatura junho 2026
