import type { NomeIcone } from '@/types/icone';

export interface Categoria {
  id: string;
  nome: string;
  icone: NomeIcone;
}

// Uma linha da tabela "Características do produto".
export interface Caracteristica {
  nome: string;
  valor: string;
}

export type CondicaoProduto = 'novo' | 'usado';

export interface Produto {
  id: string;
  titulo: string;
  categoriaId: string;
  // No lugar da foto, um ícone local: o app não depende de imagens da Internet.
  icone: NomeIcone;
  preco: number;
  // Preço "de": quando existe, aparece riscado e vira o "% OFF".
  precoOriginal?: number;
  // Número máximo de parcelas sem juros.
  parcelas: number;
  freteGratis: boolean;
  // Entrega "FULL" (o produto já está no centro de distribuição).
  full: boolean;
  condicao: CondicaoProduto;
  vendidos: number;
  avaliacao: number;
  totalAvaliacoes: number;
  estoque: number;
  vendedor: string;
  descricao: string;
  caracteristicas: Caracteristica[];
}
