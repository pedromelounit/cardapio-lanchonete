import { Routes } from '@angular/router';
import { Cardapio } from './pages/cardapio/cardapio';
import { Carrinho } from './pages/carrinho/carrinho';

export const routes: Routes = [
  { path: '', component: Cardapio, title: 'Cardápio | Lanche da Praça' },
  { path: 'carrinho', component: Carrinho, title: 'Carrinho | Lanche da Praça' },
  { path: '**', redirectTo: '' },
];
