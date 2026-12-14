export type Categoria = 'lanches' | 'porcoes' | 'bebidas' | 'sobremesas';

export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  categoria: Categoria;
  emoji: string;
  destaque?: boolean;
}

export interface ItemCarrinho {
  produto: Produto;
  quantidade: number;
  observacao: string;
}
