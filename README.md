# Lanche da Praça – Cardápio Online em Angular

Cardápio online para lanchonete, com carrinho de compras e envio do pedido pelo WhatsApp.
Projeto de estudo feito para praticar Angular.

🔗 **Acesse:** https://pedromelounit.github.io/cardapio-lanchonete/

## Funcionalidades
- Cardápio com filtro por categoria e busca (funciona com ou sem acento)
- Carrinho com quantidade, observação por item e remoção
- Carrinho salvo no navegador (`localStorage`), não perde ao atualizar a página
- Escolha entre entrega e retirada, com taxa de entrega calculada no total
- Pedido montado automaticamente e enviado pelo WhatsApp
- Layout responsivo

## Tecnologias
- Angular 22 (standalone components, signals e novo control flow `@if` / `@for`)
- TypeScript
- Angular Router e Forms
- CSS puro

## Estrutura
```
src/app
├── components/   → header e card de produto
├── pages/        → cardápio e carrinho
├── services/     → CarrinhoService (estado do carrinho com signals)
├── models/       → interfaces Produto e ItemCarrinho
└── data/         → lista de produtos e configurações
```

## Como rodar
```bash
npm install
npm start
```
Depois abra `http://localhost:4200`.

## Como publicar no GitHub Pages
```bash
npm run build
```
O build vai para a pasta `docs`, que é publicada pelo GitHub Pages (Settings → Pages → Branch `main`, pasta `/docs`).

## Autor
**Pedro Melo** – Estudante de Ciência da Computação (Unit)
[@dev.pmelo](https://instagram.com/dev.pmelo)
