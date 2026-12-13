import { StyleSheet, Text, View } from 'react-native';

import { Cores, Espaco } from '@/constants/tema';
import { calcularDesconto, formatarPreco, separarPreco } from '@/utils/formatacao';

// O bloco de preço do Mercado Livre: preço antigo riscado, preço atual com
// centavos pequenos, "% OFF" e o parcelamento sem juros.
// Usado no card da lista (tamanho "normal") e nos detalhes ("grande").
interface PrecoProps {
  preco: number;
  precoOriginal?: number;
  parcelas: number;
  tamanho?: 'normal' | 'grande';
}

export function Preco({ preco, precoOriginal, parcelas, tamanho = 'normal' }: PrecoProps) {
  const grande = tamanho === 'grande';
  const { reais, centavos } = separarPreco(preco);
  const valorDaParcela = formatarPreco(preco / parcelas);

  return (
    <View>
      {precoOriginal ? (
        <Text style={styles.precoOriginal}>{formatarPreco(precoOriginal)}</Text>
      ) : null}

      <View style={styles.linha}>
        <Text style={[styles.reais, grande && styles.reaisGrande]}>R$ {reais}</Text>
        <Text style={[styles.centavos, grande && styles.centavosGrande]}>{centavos}</Text>
        {precoOriginal ? (
          <Text style={[styles.desconto, grande && styles.descontoGrande]}>
            {calcularDesconto(preco, precoOriginal)}% OFF
          </Text>
        ) : null}
      </View>

      <Text style={[styles.parcelas, grande && styles.parcelasGrande]}>
        em {parcelas}x {valorDaParcela} sem juros
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  precoOriginal: {
    fontSize: 12,
    color: Cores.textoSecundario,
    textDecorationLine: 'line-through',
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  reais: {
    fontSize: 22,
    color: Cores.texto,
  },
  reaisGrande: {
    fontSize: 34,
    fontWeight: '300',
  },
  centavos: {
    fontSize: 11,
    marginTop: 3,
    marginLeft: 2,
    color: Cores.texto,
  },
  centavosGrande: {
    fontSize: 16,
    marginTop: 5,
  },
  desconto: {
    fontSize: 13,
    marginTop: 5,
    marginLeft: Espaco.sm,
    color: Cores.verde,
  },
  descontoGrande: {
    fontSize: 16,
    marginTop: 9,
  },
  parcelas: {
    fontSize: 13,
    color: Cores.verde,
  },
  parcelasGrande: {
    fontSize: 15,
    marginTop: 2,
  },
});
