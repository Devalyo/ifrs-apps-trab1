import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { Cores } from '@/constants/tema';
import type { NomeIcone } from '@/types/icone';

// Faz o papel da foto do produto: um ícone local sobre fundo claro.
// O mesmo componente aparece pequeno no card e grande nos detalhes.
interface ImagemProdutoProps {
  icone: NomeIcone;
  tamanho: number;
}

export function ImagemProduto({ icone, tamanho }: ImagemProdutoProps) {
  return (
    <View style={[styles.moldura, { width: tamanho, height: tamanho }]}>
      <MaterialCommunityIcons name={icone} size={tamanho * 0.55} color={Cores.texto} />
    </View>
  );
}

const styles = StyleSheet.create({
  moldura: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    backgroundColor: Cores.imagem,
  },
});
