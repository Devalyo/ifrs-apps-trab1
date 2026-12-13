import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BannerEndereco } from '@/components/banner-endereco';
import { BarraDeBusca } from '@/components/barra-de-busca';
import { CartaoProduto } from '@/components/cartao-produto';
import { Chip } from '@/components/chip';
import { Cores, Espaco } from '@/constants/tema';
import { useEndereco } from '@/contexts/endereco-context';
import { CATEGORIA_TODOS, CATEGORIAS } from '@/data/categorias';
import { PRODUTOS } from '@/data/produtos';
import type { Produto } from '@/types/produto';

// TELA 1 — LISTA DE PRODUTOS — src/app/index.tsx -> rota "/"
//
// Cabeçalho amarelo (busca + "Enviar para…"), filtro por categoria e a
// FlatList de produtos vinda de src/data/produtos.ts. Tocar num produto
// abre os detalhes passando o id pela rota.
export default function ListaDeProdutosScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { endereco } = useEndereco();

  const [busca, setBusca] = useState('');
  const [categoriaId, setCategoriaId] = useState(CATEGORIA_TODOS);

  // A lista exibida é derivada do estado a cada render: não precisa de um
  // useState só para ela.
  const termo = busca.trim().toLowerCase();
  const produtos = PRODUTOS.filter(
    (produto) =>
      (categoriaId === CATEGORIA_TODOS || produto.categoriaId === categoriaId) &&
      produto.titulo.toLowerCase().includes(termo),
  );

  function abrirProduto(produto: Produto) {
    // Passagem de parâmetro: o [id] do nome do arquivo recebe produto.id.
    router.push({ pathname: '/produto/[id]', params: { id: produto.id } });
  }

  return (
    <View style={styles.tela}>
      <View style={[styles.cabecalho, { paddingTop: insets.top + Espaco.sm }]}>
        <BarraDeBusca valor={busca} onChangeText={setBusca} />
        <BannerEndereco endereco={endereco} onPress={() => router.push('/endereco')} />
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(produto) => produto.id}
        renderItem={({ item }) => (
          <CartaoProduto produto={item} onPress={() => abrirProduto(item)} />
        )}
        ItemSeparatorComponent={Separador}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={{ paddingBottom: insets.bottom + Espaco.md }}
        ListHeaderComponent={
          <View>
            <FlatList
              horizontal
              data={CATEGORIAS}
              keyExtractor={(categoria) => categoria.id}
              renderItem={({ item }) => (
                <Chip
                  rotulo={item.nome}
                  icone={item.icone}
                  selecionado={item.id === categoriaId}
                  onPress={() => setCategoriaId(item.id)}
                />
              )}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categorias}
            />
            <Text style={styles.resultados}>
              {produtos.length} {produtos.length === 1 ? 'resultado' : 'resultados'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Text style={styles.vazioTitulo}>Não há anúncios que correspondem à sua busca.</Text>
            <Text style={styles.vazioTexto}>Revise a ortografia ou escolha outra categoria.</Text>
          </View>
        }
      />
    </View>
  );
}

function Separador() {
  return <View style={styles.separador} />;
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },
  cabecalho: {
    paddingHorizontal: Espaco.md,
    paddingBottom: Espaco.sm,
    backgroundColor: Cores.amarelo,
  },
  categorias: {
    gap: Espaco.sm,
    paddingHorizontal: Espaco.md,
    paddingVertical: 12,
  },
  resultados: {
    paddingHorizontal: Espaco.md,
    paddingBottom: Espaco.sm,
    fontSize: 13,
    color: Cores.textoSecundario,
  },
  separador: {
    height: 1,
    backgroundColor: Cores.borda,
  },
  vazio: {
    margin: Espaco.md,
    padding: Espaco.lg,
    gap: Espaco.sm,
    borderRadius: 6,
    backgroundColor: Cores.superficie,
  },
  vazioTitulo: {
    fontSize: 16,
    fontWeight: '600',
    color: Cores.texto,
  },
  vazioTexto: {
    fontSize: 14,
    color: Cores.textoSecundario,
  },
});
