import type { NomeIcone } from '@/types/icone';

export type TipoEndereco = 'residencial' | 'trabalho';

// Os dados do formulário de endereço. Todos os campos são strings (mesmo
// CEP e número), porque é isso que o TextInput entrega.
export interface Endereco {
  nome: string;
  telefone: string;
  cep: string;
  uf: string;
  cidade: string;
  bairro: string;
  rua: string;
  numero: string;
  semNumero: boolean;
  complemento: string;
  tipo: TipoEndereco;
}

// Uma mensagem de erro opcional para cada campo do Endereco.
export type ErrosEndereco = Partial<Record<keyof Endereco, string>>;

export interface Estado {
  sigla: string;
  nome: string;
}

export interface OpcaoTipoEndereco {
  valor: TipoEndereco;
  rotulo: string;
  icone: NomeIcone;
}

// O que um CEP preenche sozinho no formulário.
export type DadosDoCep = Pick<Endereco, 'uf' | 'cidade' | 'bairro' | 'rua'>;
