import { Component, computed, inject, signal } from '@angular/core';
import { CATEGORIAS, PRODUTOS } from '../../data/produtos';
import { Produto } from '../../models/produto';
import { CarrinhoService } from '../../services/carrinho';
import { ProdutoCard } from '../../components/produto-card/produto-card';

@Component({
  selector: 'app-cardapio',
  imports: [ProdutoCard],
  templateUrl: './cardapio.html',
  styleUrl: './cardapio.css',
})
export class Cardapio {
  carrinho = inject(CarrinhoService);

  categorias = CATEGORIAS;
  categoriaAtual = signal('todos');
  busca = signal('');
  aviso = signal('');

  produtosFiltrados = computed(() => {
    const texto = this.normalizar(this.busca());

    return PRODUTOS.filter(p => {
      const categoriaOk = this.categoriaAtual() === 'todos' || p.categoria === this.categoriaAtual();
      const buscaOk = !texto || this.normalizar(p.nome + ' ' + p.descricao).includes(texto);
      return categoriaOk && buscaOk;
    });
  });

  private timer?: ReturnType<typeof setTimeout>;

  adicionar(produto: Produto) {
    this.carrinho.adicionar(produto);
    this.aviso.set(`${produto.nome} adicionado ao carrinho`);

    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.aviso.set(''), 2000);
  }

  // tira acento pra busca funcionar com "porcao" ou "porção"
  private normalizar(texto: string) {
    return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  }
}
