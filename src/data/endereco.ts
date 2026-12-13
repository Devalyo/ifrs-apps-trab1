import type { DadosDoCep, Endereco, Estado, OpcaoTipoEndereco } from '@/types/endereco';

// Estado inicial do formulário quando ainda não há endereço salvo.
export const ENDERECO_VAZIO: Endereco = {
  nome: '',
  telefone: '',
  cep: '',
  uf: '',
  cidade: '',
  bairro: '',
  rua: '',
  numero: '',
  semNumero: false,
  complemento: '',
  tipo: 'residencial',
};

export const TIPOS_ENDERECO: OpcaoTipoEndereco[] = [
  { valor: 'residencial', rotulo: 'Residencial', icone: 'home-outline' },
  { valor: 'trabalho', rotulo: 'Trabalho', icone: 'briefcase-outline' },
];

export const ESTADOS: Estado[] = [
  { sigla: 'AC', nome: 'Acre' },
  { sigla: 'AL', nome: 'Alagoas' },
  { sigla: 'AP', nome: 'Amapá' },
  { sigla: 'AM', nome: 'Amazonas' },
  { sigla: 'BA', nome: 'Bahia' },
  { sigla: 'CE', nome: 'Ceará' },
  { sigla: 'DF', nome: 'Distrito Federal' },
  { sigla: 'ES', nome: 'Espírito Santo' },
  { sigla: 'GO', nome: 'Goiás' },
  { sigla: 'MA', nome: 'Maranhão' },
  { sigla: 'MT', nome: 'Mato Grosso' },
  { sigla: 'MS', nome: 'Mato Grosso do Sul' },
  { sigla: 'MG', nome: 'Minas Gerais' },
  { sigla: 'PA', nome: 'Pará' },
  { sigla: 'PB', nome: 'Paraíba' },
  { sigla: 'PR', nome: 'Paraná' },
  { sigla: 'PE', nome: 'Pernambuco' },
  { sigla: 'PI', nome: 'Piauí' },
  { sigla: 'RJ', nome: 'Rio de Janeiro' },
  { sigla: 'RN', nome: 'Rio Grande do Norte' },
  { sigla: 'RS', nome: 'Rio Grande do Sul' },
  { sigla: 'RO', nome: 'Rondônia' },
  { sigla: 'RR', nome: 'Roraima' },
  { sigla: 'SC', nome: 'Santa Catarina' },
  { sigla: 'SP', nome: 'São Paulo' },
  { sigla: 'SE', nome: 'Sergipe' },
  { sigla: 'TO', nome: 'Tocantins' },
];

// No app real o CEP é consultado num serviço externo. Aqui é uma tabela
// local (o trabalho não pode depender da Internet): digitar um destes CEPs
// preenche estado, cidade, bairro e rua. A chave é o CEP só com dígitos.
// Partial<...>: nem toda string é um CEP da tabela, então a consulta pode
// dar undefined, e o TypeScript obriga a tratar esse caso.
export const CEPS: Partial<Record<string, DadosDoCep>> = {
  '01310100': { uf: 'SP', cidade: 'São Paulo', bairro: 'Bela Vista', rua: 'Avenida Paulista' },
  '22021001': {
    uf: 'RJ',
    cidade: 'Rio de Janeiro',
    bairro: 'Copacabana',
    rua: 'Avenida Atlântica',
  },
  '90030041': {
    uf: 'RS',
    cidade: 'Porto Alegre',
    bairro: 'Centro Histórico',
    rua: 'Rua Coronel Vicente',
  },
};

export function buscarCep(cepSoDigitos: string): DadosDoCep | undefined {
  return CEPS[cepSoDigitos];
}
