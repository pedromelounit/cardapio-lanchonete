import { Produto } from '../models/produto';

export const PRODUTOS: Produto[] = [
  { id: 1, nome: 'X-Burguer', descricao: 'Pão, hambúrguer 120g, queijo, alface e tomate', preco: 18, categoria: 'lanches', emoji: '🍔' },
  { id: 2, nome: 'X-Bacon', descricao: 'Pão, hambúrguer 120g, queijo, bacon crocante e molho da casa', preco: 22, categoria: 'lanches', emoji: '🥓', destaque: true },
  { id: 3, nome: 'X-Tudo', descricao: 'Dois hambúrgueres, ovo, bacon, presunto, queijo, milho e batata palha', preco: 29, categoria: 'lanches', emoji: '🍔', destaque: true },
  { id: 4, nome: 'Misto Quente', descricao: 'Pão de forma, presunto e queijo na chapa', preco: 10, categoria: 'lanches', emoji: '🥪' },
  { id: 5, nome: 'Cachorro-Quente', descricao: 'Salsicha, molho de tomate, milho, ervilha e batata palha', preco: 12, categoria: 'lanches', emoji: '🌭' },

  { id: 6, nome: 'Batata Frita', descricao: 'Porção de 400g', preco: 20, categoria: 'porcoes', emoji: '🍟' },
  { id: 7, nome: 'Batata com Cheddar e Bacon', descricao: 'Porção de 400g', preco: 28, categoria: 'porcoes', emoji: '🍟', destaque: true },
  { id: 8, nome: 'Frango a Passarinho', descricao: 'Porção de 500g com limão', preco: 32, categoria: 'porcoes', emoji: '🍗' },
  { id: 9, nome: 'Macaxeira Frita', descricao: 'Porção de 400g', preco: 18, categoria: 'porcoes', emoji: '🥔' },

  { id: 10, nome: 'Refrigerante Lata', descricao: '350ml', preco: 6, categoria: 'bebidas', emoji: '🥤' },
  { id: 11, nome: 'Refrigerante 1L', descricao: 'Coca, Guaraná ou Fanta', preco: 10, categoria: 'bebidas', emoji: '🥤' },
  { id: 12, nome: 'Suco Natural', descricao: 'Laranja, maracujá, acerola ou cajá (500ml)', preco: 8, categoria: 'bebidas', emoji: '🧃' },
  { id: 13, nome: 'Água Mineral', descricao: '500ml', preco: 3, categoria: 'bebidas', emoji: '💧' },

  { id: 14, nome: 'Açaí 300ml', descricao: 'Com granola, banana e leite condensado', preco: 14, categoria: 'sobremesas', emoji: '🍨' },
  { id: 15, nome: 'Brownie', descricao: 'Brownie de chocolate com sorvete', preco: 12, categoria: 'sobremesas', emoji: '🍫' },
];

export const CATEGORIAS: { valor: string; nome: string }[] = [
  { valor: 'todos', nome: 'Todos' },
  { valor: 'lanches', nome: 'Lanches' },
  { valor: 'porcoes', nome: 'Porções' },
  { valor: 'bebidas', nome: 'Bebidas' },
  { valor: 'sobremesas', nome: 'Sobremesas' },
];

// numero de exemplo, trocar pelo da lanchonete
export const WHATSAPP = '5579999999999';
export const TAXA_ENTREGA = 5;
