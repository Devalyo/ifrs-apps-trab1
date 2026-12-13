import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avaliacao } from '@/components/avaliacao';
import { ImagemProduto } from '@/components/imagem-produto';
import { Preco } from '@/components/preco';
import { Cores, Espaco } from '@/constants/tema';
import type { Produto } from '@/types/produto';

// Um item da listagem (renderItem da FlatList da tela inicial).
// Recebe o produto inteiro e avisa o toque por `onPress`; quem decide para
// onde navegar é a tela, não o card.
interface CartaoProdutoProps {
  produto: Produto;
  onPress: () => void;
}

export function CartaoProduto({ produto, onPress }: CartaoProdutoProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.cartao, pressed && styles.pressionado]}>
      <ImagemProduto icone={produto.icone} tamanho={120} />

      <View style={styles.informacoes}>
        <Text style={styles.titulo} numberOfLines={2}>
          {produto.titulo}
        </Text>

        <Preco
          preco={produto.preco}
          precoOriginal={produto.precoOriginal}
          parcelas={produto.parcelas}
        />

        {produto.freteGratis ? (
          <View style={styles.frete}>
            <Text style={styles.freteGratis}>Frete grátis</Text>
            {produto.full ? <Text style={styles.full}>⚡FULL</Text> : null}
          </View>
        ) : null}

        <Avaliacao nota={produto.avaliacao} total={produto.totalAvaliacoes} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    gap: Espaco.md,
    padding: Espaco.md,
    backgroundColor: Cores.superficie,
  },
  pressionado: {
    opacity: 0.7,
  },
  informacoes: {
    flex: 1,
    gap: Espaco.xs,
  },
  titulo: {
    fontSize: 14,
    color: Cores.texto,
  },
  frete: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Espaco.xs,
  },
  freteGratis: {
    fontSize: 13,
    fontWeight: '600',
    color: Cores.verde,
  },
  full: {
    fontSize: 12,
    fontWeight: '800',
    fontStyle: 'italic',
    color: Cores.verde,
  },
});
