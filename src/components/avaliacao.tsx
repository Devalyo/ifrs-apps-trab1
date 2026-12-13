import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Cores } from '@/constants/tema';
import type { NomeIcone } from '@/types/icone';

const POSICOES = [1, 2, 3, 4, 5];

// Qual estrela desenhar na posição 1..5 para uma nota como 4.6.
function iconeDaEstrela(posicao: number, nota: number): NomeIcone {
  if (nota >= posicao) return 'star';
  if (nota >= posicao - 0.5) return 'star-half-full';
  return 'star-outline';
}

interface AvaliacaoProps {
  nota: number;
  total: number;
  tamanho?: number;
}

export function Avaliacao({ nota, total, tamanho = 12 }: AvaliacaoProps) {
  return (
    <View style={styles.linha} accessibilityLabel={`Nota ${nota} de 5, ${total} avaliações`}>
      <Text style={[styles.nota, { fontSize: tamanho }]}>{nota.toFixed(1)}</Text>
      {POSICOES.map((posicao) => (
        <MaterialCommunityIcons
          key={posicao}
          name={iconeDaEstrela(posicao, nota)}
          size={tamanho}
          color={Cores.azul}
        />
      ))}
      <Text style={[styles.total, { fontSize: tamanho }]}>({total})</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1,
  },
  nota: {
    marginRight: 3,
    color: Cores.textoSecundario,
  },
  total: {
    marginLeft: 3,
    color: Cores.textoSecundario,
  },
});
