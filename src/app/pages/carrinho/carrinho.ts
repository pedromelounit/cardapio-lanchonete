import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CarrinhoService } from '../../services/carrinho';
import { TAXA_ENTREGA, WHATSAPP } from '../../data/produtos';

@Component({
  selector: 'app-carrinho',
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './carrinho.html',
  styleUrl: './carrinho.css',
})
export class Carrinho {
  carrinho = inject(CarrinhoService);

  nome = '';
  endereco = '';
  pagamento = 'pix';
  tipoEntrega = signal<'entrega' | 'retirada'>('entrega');

  taxa = computed(() => (this.tipoEntrega() === 'entrega' ? TAXA_ENTREGA : 0));
  total = computed(() => this.carrinho.subtotal() + this.taxa());

  enviarPedido() {
    const linhas = this.carrinho.itens().map(item => {
      let linha = `• ${item.quantidade}x ${item.produto.nome} - R$ ${(item.produto.preco * item.quantidade).toFixed(2)}`;
      if (item.observacao) linha += `\n   Obs: ${item.observacao}`;
      return linha;
    });

    let msg = `Olá! Quero fazer um pedido:\n\n${linhas.join('\n')}\n\n`;
    msg += `Subtotal: R$ ${this.carrinho.subtotal().toFixed(2)}\n`;
    if (this.taxa() > 0) msg += `Entrega: R$ ${this.taxa().toFixed(2)}\n`;
    msg += `*Total: R$ ${this.total().toFixed(2)}*\n\n`;
    msg += `Nome: ${this.nome}\n`;
    msg += this.tipoEntrega() === 'entrega' ? `Endereço: ${this.endereco}\n` : 'Vou retirar no local\n';
    msg += `Pagamento: ${this.pagamento}`;

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
  }

  podeEnviar() {
    if (!this.nome.trim()) return false;
    if (this.tipoEntrega() === 'entrega' && !this.endereco.trim()) return false;
    return this.carrinho.itens().length > 0;
  }
}
