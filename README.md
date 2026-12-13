# Trabalho Prático I — Reprodução de Interface Mobile

**Disciplina:** Desenvolvimento de Aplicativos
**Aluno:** Daniel de Carvalho Machado

App em React Native + Expo + TypeScript que reproduz três telas do
**Mercado Livre**, formando o fluxo de compra:
**Lista de produtos → Detalhes do produto → Cadastro de endereço de entrega.**

## 1. Aplicativo de referência

**Mercado Livre** (app de marketplace para Android/iOS). Foram reproduzidos
a organização e os elementos visuais característicos dele: o cabeçalho
amarelo com a busca e o "Enviar para…", os resultados em linhas com a imagem
à esquerda, o preço com centavos pequenos e "% OFF", o parcelamento e o
"Frete grátis" em verde, o selo ⚡FULL, as estrelas azuis, os botões
"Comprar agora" e "Adicionar ao carrinho", a tabela zebrada de
características e o formulário de endereço com "Sem número" e
"Residencial/Trabalho".

Não é uma cópia *pixel-perfect*: as fotos dos produtos são ícones locais, e
não há logo nem marcas do Mercado Livre.

## 2. As três telas

| # | Tela | Rota (Expo Router) | Arquivo |
| --- | --- | --- | --- |
| 1 | Lista de produtos | `/` | `src/app/index.tsx` |
| 2 | Detalhes do produto | `/produto/[id]` | `src/app/produto/[id].tsx` |
| 3 | Endereço de entrega (formulário) | `/endereco` | `src/app/endereco.tsx` |

**Tela 1 — Lista de produtos.** Cabeçalho amarelo com barra de busca e a
faixa "Enviar para…", que mostra o endereço salvo ou "Informe seu CEP" e
abre o formulário. Abaixo, as categorias em chips (Todos, Celulares,
Eletrônicos…) e a `FlatList` de produtos. A busca e a categoria filtram a
lista na hora e o contador mostra quantos produtos sobraram. Sem
resultados, aparece uma mensagem própria. Tocar num produto abre os detalhes.

**Tela 2 — Detalhes do produto.** Recebe o `id` pela rota e busca o produto
nos dados mockados. Mostra condição e vendidos, título, avaliação, imagem,
preço com desconto e parcelas, a entrega ("Chegará grátis amanhã" e o
endereço salvo), estoque, o vendedor, a tabela de características e a
descrição. "Comprar agora" abre o formulário levando o id do produto, e
"Adicionar ao carrinho" mostra uma confirmação. Um id que não existe,
como `/produto/999`, mostra "Produto não encontrado".

**Tela 3 — Endereço de entrega.** É o formulário. Quando vem do
"Comprar agora", mostra no topo o produto que está sendo comprado. Os campos
são nome, telefone (com máscara), CEP (com máscara e preenchimento
automático), estado (chips), cidade, bairro, rua, número com o `Switch`
"Sem número", complemento e o tipo de endereço (Residencial/Trabalho). Ao
salvar, valida os campos e marca de vermelho os que têm problema. Se estiver
tudo certo, grava o endereço e mostra a confirmação. Depois disso, a lista e
os detalhes passam a mostrar "Enviar para…" com o endereço novo. Ao abrir
o formulário de novo, ele vem preenchido para edição.

## 3. Como executar

Requer Node.js LTS. Não é preciso servidor nem Internet para usar o app.

```bash
npm install
npx expo start
```

Depois: `a` para Android (emulador ou Expo Go), `i` para iOS, `w` para o
navegador. No celular, basta escanear o QR code com o Expo Go.

O projeto usa o **Expo SDK 57**, e o Expo Go do celular precisa ser
compatível com essa versão.

**CEPs de teste** (preenchem estado, cidade, bairro e rua sozinhos):
`01310-100` (São Paulo/SP), `22021-001` (Rio de Janeiro/RJ) e
`90030-041` (Porto Alegre/RS). Qualquer outro CEP com 8 dígitos é aceito,
mas aí o restante do endereço é digitado à mão.

## 4. Screenshots

| Tela 1 — Lista | Tela 2 — Detalhes | Tela 3 — Endereço |
| --- | --- | --- |
| ![Lista de produtos](docs/screenshots/01-lista.png) | ![Detalhes do produto](docs/screenshots/02-detalhes.png) | ![Formulário de endereço](docs/screenshots/03-endereco.png) |

Validação, confirmação e o endereço aparecendo nas outras telas:

| Validação | Endereço salvo | Detalhes com endereço | Lista com endereço |
| --- | --- | --- | --- |
| ![Validação](docs/screenshots/03-endereco-validacao.png) | ![Salvo](docs/screenshots/04-endereco-salvo.png) | ![Detalhes com endereço](docs/screenshots/05-detalhes-com-endereco.png) | ![Lista com endereço](docs/screenshots/06-lista-com-endereco.png) |

## 5. Funcionalidades implementadas

- **Listagem** com `FlatList` + `keyExtractor`, gerada do array `PRODUTOS`,
  com cada item desenhado por `CartaoProduto`. As categorias também são uma
  `FlatList` (horizontal).
- **Busca** pelo título e **filtro por categoria**, com contador de
  resultados e estado vazio.
- **Navegação** com Expo Router (Stack) nos dois sentidos: botão voltar do
  cabeçalho, gesto/botão do sistema e o botão "Voltar ao produto".
- **Passagem de parâmetros** em dois trechos:
  - Lista → Detalhes: `router.push({ pathname: '/produto/[id]', params: { id } })`,
    lido com `useLocalSearchParams<{ id: string }>()`.
  - Detalhes → Formulário: `params: { produtoId }`, usado para mostrar o
    resumo do produto no topo do formulário.
- **Formulário controlado**: o estado `form` (`useState<Endereco>`) guarda
  todos os campos, e cada `onChangeText`/`onValueChange` o atualiza.
  Os controles são `TextInput` de texto, de telefone e numéricos, um
  `Switch` e opções de seleção em chips.
- **Máscaras** de telefone e CEP enquanto digita.
- **Preenchimento automático pelo CEP** a partir de uma tabela local.
- **Validação**: nome e sobrenome, telefone com DDD, CEP de 8 dígitos,
  estado, cidade, bairro, rua e número, que deixa de ser obrigatório com
  "Sem número". O erro aparece no próprio campo e some quando ele é corrigido.
- **Feedback visual** com o componente `Aviso`: "Revise os campos
  destacados", "Endereço salvo!" e "Adicionado ao carrinho". Não há envio a
  servidor.
- **Estado compartilhado**: o endereço salvo fica num contexto
  (`EnderecoProvider`) e aparece na lista e nos detalhes.
- **Funciona offline**: nenhum `fetch`, nenhuma imagem remota. Os ícones
  vêm de `@expo/vector-icons`, com a fonte empacotada no app.

### Estado: onde fica cada coisa

| Estado | Onde | Por quê |
| --- | --- | --- |
| `busca`, `categoriaId` | `useState` na tela 1 | só a lista usa |
| `noCarrinho` | `useState` na tela 2 | só os detalhes usam |
| `form`, `erros`, `salvo` | `useState` na tela 3 | o formulário em edição |
| `endereco` salvo | `EnderecoContext` (acima do Stack) | as três telas leem |

A lista filtrada da tela 1 não é um estado: é calculada a partir de
`busca` e `categoriaId` a cada render.

## 6. Onde estão os dados mockados

Tudo em `src/data/`, tipado com as interfaces de `src/types/`:

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/produtos.ts` | `PRODUTOS`: 13 produtos (preço, parcelas, frete, avaliação, estoque, vendedor, descrição e características) e `buscarProdutoPorId(id)` |
| `src/data/categorias.ts` | `CATEGORIAS`: os chips de categoria da lista |
| `src/data/endereco.ts` | `ESTADOS` (27 UFs), `TIPOS_ENDERECO`, `CEPS` (tabela de CEPs de teste), `buscarCep()` e `ENDERECO_VAZIO` (estado inicial do formulário) |

Os tipos ficam em `src/types/produto.ts` (`Produto`, `Categoria`,
`Caracteristica`), em `src/types/endereco.ts` (`Endereco`, `ErrosEndereco`,
`Estado`, `OpcaoTipoEndereco`, `DadosDoCep`) e em `src/types/icone.ts`
(`NomeIcone`). `NomeIcone` é tirado das props do próprio ícone, então um
nome de ícone inexistente nos dados é erro de compilação. Não há `any` no
projeto.

## 7. Componentes reutilizáveis

Todos em `src/components/`, com *props* tipadas por `interface`:

| Componente | O que é | Onde é usado |
| --- | --- | --- |
| `CartaoProduto` | item da listagem | `renderItem` da tela 1 |
| `ImagemProduto` | "foto" do produto (ícone local), com `tamanho` | card, detalhes e resumo no formulário |
| `Preco` | preço riscado, preço com centavos, % OFF e parcelas (`normal`/`grande`) | card e detalhes |
| `Avaliacao` | nota + 5 estrelas (cheia/meia/vazia) + total | card e detalhes |
| `BarraDeBusca` | campo de busca controlado, com botão de limpar | tela 1 |
| `BannerEndereco` | faixa "Enviar para… / Informe seu CEP" | tela 1 |
| `Chip` | pílula selecionável, com ícone opcional | categorias (tela 1), estado e tipo de endereço (tela 3) |
| `Botao` | botão `primario`/`secundario` | telas 2 e 3 |
| `TabelaCaracteristicas` | tabela zebrada nome/valor | tela 2 |
| `CampoFormulario` | rótulo + `TextInput` + erro/ajuda (estende `TextInputProps`) | 8 campos da tela 3 |
| `Aviso` | caixa de sucesso/erro | telas 2 e 3 |

Além dos componentes:

- `src/contexts/endereco-context.tsx` tem o contexto do endereço salvo.
- `src/utils/formatacao.ts` tem funções puras de preço, máscaras de
  CEP/telefone e resumo do endereço.
- `src/utils/validacao.ts` tem `validarEndereco()`.
- `src/constants/tema.ts` tem as cores e os espaçamentos.

## Estrutura do projeto

```
src/
├── app/                      # rotas (Expo Router): exatamente 3 telas + layout
│   ├── _layout.tsx           # Stack + EnderecoProvider
│   ├── index.tsx             # Tela 1 — lista
│   ├── produto/[id].tsx      # Tela 2 — detalhes (segmento dinâmico [id])
│   └── endereco.tsx          # Tela 3 — formulário
├── components/               # componentes reutilizáveis (tabela acima)
├── constants/tema.ts         # cores e espaçamentos
├── contexts/endereco-context.tsx
├── data/                     # dados mockados
├── types/                    # interfaces e tipos
└── utils/                    # formatação e validação
docs/screenshots/             # imagens deste README
```
