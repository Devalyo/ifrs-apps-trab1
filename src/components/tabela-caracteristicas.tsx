import { StyleSheet, Text, View } from 'react-native';

import { Cores, Espaco } from '@/constants/tema';
import type { Caracteristica } from '@/types/produto';

// "Características do produto": tabela de duas colunas com linhas zebradas.
// É uma lista curta e fixa dentro de um ScrollView, então um .map() basta
// (a FlatList faz sentido para coleções grandes ou de tamanho variável).
interface TabelaCaracteristicasProps {
  caracteristicas: Caracteristica[];
}

export function TabelaCaracteristicas({ caracteristicas }: TabelaCaracteristicasProps) {
  return (
    <View style={styles.tabela}>
      {caracteristicas.map((item, indice) => (
        <View key={item.nome} style={[styles.linha, indice % 2 === 0 && styles.linhaEscura]}>
          <Text style={styles.nome}>{item.nome}</Text>
          <Text style={styles.valor}>{item.valor}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabela: {
    borderRadius: 6,
    overflow: 'hidden',
  },
  linha: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: Espaco.md,
    backgroundColor: Cores.imagem,
  },
  linhaEscura: {
    backgroundColor: Cores.fundo,
  },
  nome: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: Cores.texto,
  },
  valor: {
    flex: 1,
    fontSize: 14,
    color: Cores.texto,
  },
});
