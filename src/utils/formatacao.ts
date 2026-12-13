import type { Endereco } from '@/types/endereco';

// Funções puras de formatação: recebem um valor e devolvem um texto.

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

// 189.9 -> "R$ 189,90"
export function formatarPreco(valor: number): string {
  return moeda.format(valor);
}

// O Mercado Livre mostra os centavos pequenos, ao lado dos reais:
// 1899.9 -> { reais: "1.899", centavos: "90" }
export function separarPreco(valor: number): { reais: string; centavos: string } {
  const emCentavos = Math.round(valor * 100);
  const reais = Math.floor(emCentavos / 100);
  const centavos = emCentavos % 100;
  return {
    reais: reais.toLocaleString('pt-BR'),
    centavos: String(centavos).padStart(2, '0'),
  };
}

// 1899 de 2499 -> 24 (por cento)
export function calcularDesconto(preco: number, precoOriginal: number): number {
  return Math.round((1 - preco / precoOriginal) * 100);
}

// 5000 -> "+5mil vendidos"; 25 -> "+25 vendidos"
export function formatarVendidos(quantidade: number): string {
  if (quantidade >= 1000) {
    return `+${Math.floor(quantidade / 1000)}mil vendidos`;
  }
  return `+${quantidade} vendidos`;
}

export function apenasDigitos(texto: string): string {
  return texto.replace(/\D/g, '');
}

// Máscara enquanto digita: "90030041" -> "90030-041"
export function formatarCep(texto: string): string {
  const digitos = apenasDigitos(texto).slice(0, 8);
  if (digitos.length <= 5) return digitos;
  return `${digitos.slice(0, 5)}-${digitos.slice(5)}`;
}

// Máscara enquanto digita: "51999998888" -> "(51) 99999-8888"
export function formatarTelefone(texto: string): string {
  const digitos = apenasDigitos(texto).slice(0, 11);
  if (digitos.length <= 2) return digitos;
  const ddd = digitos.slice(0, 2);
  const resto = digitos.slice(2);
  // Fixo tem 8 dígitos depois do DDD (4+4); celular tem 9 (5+4).
  const corte = resto.length > 8 ? 5 : 4;
  if (resto.length <= corte) return `(${ddd}) ${resto}`;
  return `(${ddd}) ${resto.slice(0, corte)}-${resto.slice(corte)}`;
}

// Uma linha só, para "Enviar para…": "Rua Coronel Vicente, 281 - Porto Alegre/RS"
export function resumirEndereco(endereco: Endereco): string {
  const numero = endereco.semNumero ? 'S/N' : endereco.numero;
  return `${endereco.rua}, ${numero} - ${endereco.cidade}/${endereco.uf}`;
}
