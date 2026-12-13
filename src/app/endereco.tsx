import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { Aviso } from '@/components/aviso';
import { Botao } from '@/components/botao';
import { CampoFormulario } from '@/components/campo-formulario';
import { Chip } from '@/components/chip';
import { ImagemProduto } from '@/components/imagem-produto';
import { Cores, Espaco } from '@/constants/tema';
import { useEndereco } from '@/contexts/endereco-context';
import { buscarCep, CEPS, ENDERECO_VAZIO, ESTADOS, TIPOS_ENDERECO } from '@/data/endereco';
import { buscarProdutoPorId } from '@/data/produtos';
import type { Endereco, ErrosEndereco } from '@/types/endereco';
import {
  apenasDigitos,
  formatarCep,
  formatarPreco,
  formatarTelefone,
  resumirEndereco,
} from '@/utils/formatacao';
import { validarEndereco } from '@/utils/validacao';

// Texto de ajuda do CEP, montado a partir da tabela mockada.
const CEPS_DE_EXEMPLO = Object.keys(CEPS).sort().map(formatarCep).join(' · ');

// TELA 3 — FORMULÁRIO DE ENDEREÇO — src/app/endereco.tsx -> rota "/endereco"
//
// Aberta pela lista ("Enviar para…") ou pelos detalhes ("Comprar agora",
// que manda também ?produtoId=...). Todos os campos são controlados: o
// valor mostrado vem do estado `form`, e cada digitação atualiza o estado.
export default function EnderecoScreen() {
  const router = useRouter();
  const { produtoId } = useLocalSearchParams<{ produtoId?: string }>();
  const { endereco, salvarEndereco } = useEndereco();

  const produto = produtoId ? buscarProdutoPorId(produtoId) : undefined;

  // Começa com o endereço já salvo (edição) ou com tudo vazio (cadastro).
  const [form, setForm] = useState<Endereco>(endereco ?? ENDERECO_VAZIO);
  const [erros, setErros] = useState<ErrosEndereco>({});
  const [salvo, setSalvo] = useState(false);

  const temErros = Object.values(erros).some(Boolean);
  const estadoSelecionado = ESTADOS.find((estado) => estado.sigla === form.uf);

  // Atualiza um campo só. O genérico K liga o nome do campo ao tipo do valor:
  // atualizar('semNumero', true) compila; atualizar('semNumero', 'sim') não.
  function atualizar<K extends keyof Endereco>(campo: K, valor: Endereco[K]) {
    setForm((atual) => ({ ...atual, [campo]: valor }));
    setErros((atuais) => ({ ...atuais, [campo]: undefined }));
    setSalvo(false);
  }

  function alterarCep(texto: string) {
    const cep = formatarCep(texto);
    const dados = buscarCep(apenasDigitos(cep));
    atualizar('cep', cep);

    // CEP conhecido: preenche estado, cidade, bairro e rua de uma vez.
    if (dados) {
      setForm((atual) => ({ ...atual, ...dados }));
      setErros((atuais) => ({
        ...atuais,
        uf: undefined,
        cidade: undefined,
        bairro: undefined,
        rua: undefined,
      }));
    }
  }

  function salvar() {
    const encontrados = validarEndereco(form);
    setErros(encontrados);

    if (Object.keys(encontrados).length > 0) {
      setSalvo(false);
      return;
    }

    // Sem servidor: "salvar" é gravar no contexto, que as outras telas leem.
    salvarEndereco(form);
    setSalvo(true);
  }

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.conteudo}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets>
      {produto ? (
        <View style={[styles.bloco, styles.resumoProduto]}>
          <ImagemProduto icone={produto.icone} tamanho={56} />
          <View style={styles.resumoTextos}>
            <Text style={styles.resumoRotulo}>Você está comprando</Text>
            <Text style={styles.resumoTitulo} numberOfLines={1}>
              {produto.titulo}
            </Text>
            <Text style={styles.resumoPreco}>{formatarPreco(produto.preco)}</Text>
          </View>
        </View>
      ) : null}

      <View style={styles.bloco}>
        <Text style={styles.titulo}>{endereco ? 'Editar endereço' : 'Adicionar endereço'}</Text>

        <CampoFormulario
          rotulo="Nome completo"
          value={form.nome}
          onChangeText={(texto) => atualizar('nome', texto)}
          placeholder="Como no seu documento"
          autoCapitalize="words"
          erro={erros.nome}
        />

        <CampoFormulario
          rotulo="Telefone de contato"
          value={form.telefone}
          onChangeText={(texto) => atualizar('telefone', formatarTelefone(texto))}
          placeholder="(51) 99999-9999"
          keyboardType="phone-pad"
          erro={erros.telefone}
        />

        <CampoFormulario
          rotulo="CEP"
          value={form.cep}
          onChangeText={alterarCep}
          placeholder="00000-000"
          keyboardType="number-pad"
          maxLength={9}
          erro={erros.cep}
          ajuda={`Preenchimento automático: ${CEPS_DE_EXEMPLO}`}
        />

        <View style={styles.grupo}>
          <Text style={styles.rotulo}>
            Estado{estadoSelecionado ? `: ${estadoSelecionado.nome}` : ''}
          </Text>
          {/* Grade que quebra linha: o estado escolhido fica sempre à vista. */}
          <View style={[styles.chips, styles.chipsQuebrando]}>
            {ESTADOS.map((estado) => (
              <Chip
                key={estado.sigla}
                rotulo={estado.sigla}
                selecionado={estado.sigla === form.uf}
                onPress={() => atualizar('uf', estado.sigla)}
              />
            ))}
          </View>
          {erros.uf ? <Text style={styles.erro}>{erros.uf}</Text> : null}
        </View>

        <CampoFormulario
          rotulo="Cidade"
          value={form.cidade}
          onChangeText={(texto) => atualizar('cidade', texto)}
          erro={erros.cidade}
        />

        <CampoFormulario
          rotulo="Bairro"
          value={form.bairro}
          onChangeText={(texto) => atualizar('bairro', texto)}
          erro={erros.bairro}
        />

        <CampoFormulario
          rotulo="Rua / Avenida"
          value={form.rua}
          onChangeText={(texto) => atualizar('rua', texto)}
          erro={erros.rua}
        />

        <View style={styles.linhaNumero}>
          <View style={styles.campoNumero}>
            <CampoFormulario
              rotulo="Número"
              value={form.semNumero ? 'S/N' : form.numero}
              onChangeText={(texto) => atualizar('numero', apenasDigitos(texto))}
              keyboardType="number-pad"
              editable={!form.semNumero}
              erro={erros.numero}
            />
          </View>
          <View style={styles.semNumero}>
            <Switch
              value={form.semNumero}
              onValueChange={(valor) => {
                atualizar('semNumero', valor);
                // Ligar "Sem número" resolve o erro do campo número.
                setErros((atuais) => ({ ...atuais, numero: undefined }));
              }}
              trackColor={{ true: Cores.azul, false: Cores.borda }}
              thumbColor={Cores.superficie}
            />
            <Text style={styles.rotulo}>Sem número</Text>
          </View>
        </View>

        <CampoFormulario
          rotulo="Complemento (opcional)"
          value={form.complemento}
          onChangeText={(texto) => atualizar('complemento', texto)}
          placeholder="Ex.: Apto 201, bloco B"
        />

        <View style={styles.grupo}>
          <Text style={styles.rotulo}>Este é o seu trabalho ou sua casa?</Text>
          <View style={styles.chips}>
            {TIPOS_ENDERECO.map((opcao) => (
              <Chip
                key={opcao.valor}
                rotulo={opcao.rotulo}
                icone={opcao.icone}
                selecionado={opcao.valor === form.tipo}
                onPress={() => atualizar('tipo', opcao.valor)}
              />
            ))}
          </View>
        </View>

        {temErros ? (
          <Aviso tipo="erro" titulo="Revise os campos destacados" />
        ) : null}

        {salvo ? (
          <Aviso
            tipo="sucesso"
            titulo="Endereço salvo!"
            mensagem={`Enviaremos para ${resumirEndereco(form)}.`}
          />
        ) : null}

        <Botao rotulo="Salvar endereço" onPress={salvar} />
        {salvo ? (
          <Botao
            rotulo={produto ? 'Voltar ao produto' : 'Voltar às compras'}
            variante="secundario"
            onPress={() => router.back()}
          />
        ) : null}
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
    gap: Espaco.md,
    padding: Espaco.md,
    backgroundColor: Cores.superficie,
  },
  resumoProduto: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resumoTextos: {
    flex: 1,
    gap: 2,
  },
  resumoRotulo: {
    fontSize: 12,
    color: Cores.textoSecundario,
  },
  resumoTitulo: {
    fontSize: 14,
    color: Cores.texto,
  },
  resumoPreco: {
    fontSize: 16,
    fontWeight: '600',
    color: Cores.texto,
  },
  titulo: {
    fontSize: 22,
    fontWeight: '600',
    color: Cores.texto,
  },
  grupo: {
    gap: Espaco.sm,
  },
  rotulo: {
    fontSize: 14,
    color: Cores.texto,
  },
  chips: {
    flexDirection: 'row',
    gap: Espaco.sm,
  },
  chipsQuebrando: {
    flexWrap: 'wrap',
  },
  erro: {
    fontSize: 12,
    color: Cores.vermelho,
  },
  linhaNumero: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Espaco.md,
  },
  campoNumero: {
    flex: 1,
  },
  semNumero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Espaco.sm,
    // Alinha o Switch com a caixa do campo, e não com o rótulo.
    marginTop: 30,
  },
});
