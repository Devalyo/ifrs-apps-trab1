import type { Categoria } from '@/types/produto';

// "Todos" não é uma categoria de verdade: selecionado, desliga o filtro.
export const CATEGORIA_TODOS = 'todos';

export const CATEGORIAS: Categoria[] = [
  { id: CATEGORIA_TODOS, nome: 'Todos', icone: 'view-grid-outline' },
  { id: 'celulares', nome: 'Celulares', icone: 'cellphone' },
  { id: 'eletronicos', nome: 'Eletrônicos', icone: 'television' },
  { id: 'informatica', nome: 'Informática', icone: 'laptop' },
  { id: 'eletrodomesticos', nome: 'Eletrodomésticos', icone: 'blender' },
  { id: 'games', nome: 'Games', icone: 'gamepad-variant-outline' },
  { id: 'moda', nome: 'Moda', icone: 'tshirt-crew-outline' },
  { id: 'ferramentas', nome: 'Ferramentas', icone: 'hammer-wrench' },
];
