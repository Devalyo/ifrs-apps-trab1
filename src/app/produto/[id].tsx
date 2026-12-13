import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Aviso } from '@/components/aviso';
import { Avaliacao } from '@/components/avaliacao';
import { Botao } from '@/components/botao';
import { ImagemProduto } from '@/components/imagem-produto';
import { Preco } from '@/components/preco';
import { TabelaCaracteristicas } from '@/components/tabela-caracteristicas';
import { Cores, Espaco } from '@/constants/tema';
import { useEndereco } from '@/contexts/endereco-context';
import { buscarProdutoPorId } from '@/data/produtos';
import { formatarVendidos, resumirEndereco } from '@/utils/formatacao';

// TELA 2 — DETALHES DO PRODUTO — src/app/produto/[id].tsx -> rota "/produto/3"
//
// O [id] no nome do arquivo é um segmento dinâmico: o valor vem da rota e é
// lido com useLocalSearchParams. Com ele buscamos o produto nos dados mockados.
export default function DetalhesDoProdutoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { endereco } = useEndereco();
  const { width } = useWindowDimensions();

  const [noCarrinho, setNoCarrinho] = useState(false);

  const produto = buscarProdutoPorId(id);

  // Um id que não existe (ex.: /produto/999 digitado no navegador).
  if (!produto) {
    return (
      <View style={styles.naoEncontrado}>
        <Text style={styles.titulo}>Produto não encontrado.</Text>
        <Botao rotulo="Voltar" onPress={() => router.back()} />
      </View>
    );
  }

  // Vai para o formulário levando o id do produto que está sendo comprado.
  // (Arrow function depois do `if`: aqui o TypeScript já sabe que o produto existe.)
  const irParaEndereco = () => {
    router.push({ pathname: '/endereco', params: { produtoId: produto.id } });
  };

  const condicao = produto.condicao === 'novo' ? 'Novo' : 'Usado';
  const tamanhoDaImagem = Math.min(width - Espaco.md * 2, 280);

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo}>
      <View style={styles.bloco}>
        <Text style={styles.condicao}>
          {condicao} | {formatarVendidos(produto.vendidos)}
        </Text>
        <Text style={styles.titulo}>{produto.titulo}</Text>
        <Avaliacao nota={produto.avaliacao} total={produto.totalAvaliacoes} tamanho={14} />

        <View style={styles.imagem}>
          <ImagemProduto icone={produto.icone} tamanho={tamanhoDaImagem} />
        </View>

        <Preco
          preco={produto.preco}
          precoOriginal={produto.precoOriginal}
          parcelas={produto.parcelas}
          tamanho="grande"
        />

        {/* Entrega: muda conforme haja ou não um endereço salvo no contexto. */}
        <View style={styles.entrega}>
          <MaterialCommunityIcons name="truck-fast-outline" size={22} color={Cores.verde} />
          <View style={styles.entregaTextos}>
            <Text style={styles.entregaTitulo}>
              {produto.freteGratis ? 'Chegará grátis amanhã' : 'Chegará amanhã'}
              {produto.full ? <Text style={styles.full}> ⚡FULL</Text> : null}
            </Text>
            <Text style={styles.entregaEndereco}>
              {endereco ? `Enviar para ${resumirEndereco(endereco)}` : 'Calcule quando chega'}
            </Text>
            <Pressable onPress={irParaEndereco} hitSlop={8}>
              <Text style={styles.link}>
                {endereco ? 'Alterar endereço' : 'Informar endereço de entrega'}
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.estoque}>
          <Text style={styles.estoqueTitulo}>Estoque disponível</Text>
          <Text style={styles.estoqueTexto}>
            {produto.estoque === 1
              ? 'Último disponível!'
              : `Quantidade: 1 unidade (+${produto.estoque} disponíveis)`}
          </Text>
        </View>

        <View style={styles.botoes}>
          <Botao rotulo="Comprar agora" onPress={irParaEndereco} />
          <Botao
            rotulo={noCarrinho ? 'Já está no carrinho' : 'Adicionar ao carrinho'}
            variante="secundario"
            desabilitado={noCarrinho}
            onPress={() => setNoCarrinho(true)}
          />
          {noCarrinho ? (
            <Aviso tipo="sucesso" titulo="Adicionado ao carrinho" mensagem={produto.titulo} />
          ) : null}
        </View>

        <View style={styles.vendedor}>
          <MaterialCommunityIcons name="storefront-outline" size={20} color={Cores.textoSecundario} />
          <Text style={styles.vendedorTexto}>
            Vendido por <Text style={styles.link}>{produto.vendedor}</Text>
          </Text>
        </View>
      </View>

      <View style={styles.bloco}>
        <Text style={styles.tituloSecao}>Características do produto</Text>
        <TabelaCaracteristicas caracteristicas={produto.caracteristicas} />
      </View>

      <View style={styles.bloco}>
        <Text style={styles.tituloSecao}>Descrição</Text>
        <Text style={styles.descricao}>{produto.descricao}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: Cores.fundo,
  },
  conteudo: {
    gap: Espaco.sm,
    paddingBottom: Espaco.xl,
  },
  bloco: {
    gap: 12,
    padding: Espaco.md,
    backgroundColor: Cores.superficie,
  },
  naoEncontrado: {
    flex: 1,
    justifyContent: 'center',
    gap: Espaco.md,
    padding: Espaco.lg,
  },
  condicao: {
    fontSize: 13,
    color: Cores.textoSecundario,
  },
  titulo: {
    fontSize: 18,
    color: Cores.texto,
  },
  imagem: {
    alignItems: 'center',
    paddingVertical: Espaco.sm,
  },
  entrega: {
    flexDirection: 'row',
    gap: Espaco.sm,
  },
  entregaTextos: {
    flex: 1,
    gap: 2,
  },
  entregaTitulo: {
    fontSize: 15,
    fontWeight: '600',
    color: Cores.verde,
  },
  full: {
    fontWeight: '800',
    fontStyle: 'italic',
  },
  entregaEndereco: {
    fontSize: 13,
    color: Cores.textoSecundario,
  },
  link: {
    fontSize: 14,
    color: Cores.azul,
  },
  estoque: {
    gap: 2,
  },
  estoqueTitulo: {
    fontSize: 15,
    fontWeight: '600',
    color: Cores.texto,
  },
  estoqueTexto: {
    fontSize: 14,
    color: Cores.textoSecundario,
  },
  botoes: {
    gap: Espaco.sm,
  },
  vendedor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Espaco.sm,
  },
  vendedorTexto: {
    fontSize: 14,
    color: Cores.textoSecundario,
  },
  tituloSecao: {
    fontSize: 18,
    fontWeight: '600',
    color: Cores.texto,
  },
  descricao: {
    fontSize: 15,
    lineHeight: 22,
    color: Cores.textoSecundario,
  },
});
