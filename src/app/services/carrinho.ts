import { Injectable, computed, effect, signal } from '@angular/core';
import { ItemCarrinho, Produto } from '../models/produto';

const CHAVE = 'carrinho-lanchonete';

@Injectable({ providedIn: 'root' })
export class CarrinhoService {
  itens = signal<ItemCarrinho[]>(this.carregar());

  quantidadeTotal = computed(() =>
    this.itens().reduce((soma, item) => soma + item.quantidade, 0)
  );

  subtotal = computed(() =>
    this.itens().reduce((soma, item) => soma + item.produto.preco * item.quantidade, 0)
  );

  constructor() {
    effect(() => {
      localStorage.setItem(CHAVE, JSON.stringify(this.itens()));
    });
  }

  adicionar(produto: Produto) {
    const existe = this.itens().find(i => i.produto.id === produto.id);

    if (existe) {
      this.alterarQuantidade(produto.id, existe.quantidade + 1);
    } else {
      this.itens.update(lista => [...lista, { produto, quantidade: 1, observacao: '' }]);
    }
  }

  alterarQuantidade(id: number, quantidade: number) {
    if (quantidade <= 0) {
      this.remover(id);
      return;
    }
    this.itens.update(lista =>
      lista.map(i => (i.produto.id === id ? { ...i, quantidade } : i))
    );
  }

  alterarObservacao(id: number, observacao: string) {
    this.itens.update(lista =>
      lista.map(i => (i.produto.id === id ? { ...i, observacao } : i))
    );
  }

  remover(id: number) {
    this.itens.update(lista => lista.filter(i => i.produto.id !== id));
  }

  limpar() {
    this.itens.set([]);
  }

  quantidadeDo(id: number) {
    return this.itens().find(i => i.produto.id === id)?.quantidade ?? 0;
  }

  private carregar(): ItemCarrinho[] {
    try {
      const salvo = localStorage.getItem(CHAVE);
      return salvo ? JSON.parse(salvo) : [];
    } catch {
      return [];
    }
  }
}
