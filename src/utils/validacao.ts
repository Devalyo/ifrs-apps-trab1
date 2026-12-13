import type { Endereco, ErrosEndereco } from '@/types/endereco';
import { apenasDigitos } from '@/utils/formatacao';

// Devolve um objeto só com os campos que têm problema.
// Objeto vazio = formulário válido.
export function validarEndereco(endereco: Endereco): ErrosEndereco {
  const erros: ErrosEndereco = {};

  if (endereco.nome.trim().split(/\s+/).length < 2) {
    erros.nome = 'Informe nome e sobrenome.';
  }

  const telefone = apenasDigitos(endereco.telefone).length;
  if (telefone < 10) {
    erros.telefone = 'Informe o telefone com DDD.';
  }

  if (apenasDigitos(endereco.cep).length !== 8) {
    erros.cep = 'O CEP precisa ter 8 dígitos.';
  }

  if (!endereco.uf) erros.uf = 'Escolha o estado.';
  if (!endereco.cidade.trim()) erros.cidade = 'Informe a cidade.';
  if (!endereco.bairro.trim()) erros.bairro = 'Informe o bairro.';
  if (!endereco.rua.trim()) erros.rua = 'Informe a rua ou avenida.';

  // O número só é obrigatório quando "Sem número" está desligado.
  if (!endereco.semNumero && !endereco.numero.trim()) {
    erros.numero = 'Informe o número ou marque "Sem número".';
  }

  return erros;
}
