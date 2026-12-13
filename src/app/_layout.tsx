import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { Cores } from '@/constants/tema';
import { EnderecoProvider } from '@/contexts/endereco-context';

// Layout raiz: um Stack com as três telas do app.
//   /                 -> app/index.tsx         (lista de produtos)
//   /produto/[id]     -> app/produto/[id].tsx  (detalhes, recebe o id)
//   /endereco         -> app/endereco.tsx      (formulário de endereço)
// O EnderecoProvider fica por fora para que as três enxerguem o endereço.
export default function RootLayout() {
  return (
    <EnderecoProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Cores.amarelo },
          headerTintColor: Cores.texto,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: Cores.fundo },
        }}>
        {/* A lista desenha o próprio cabeçalho amarelo, com a busca. */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="produto/[id]" options={{ title: 'Produto' }} />
        <Stack.Screen name="endereco" options={{ title: 'Endereço de entrega' }} />
      </Stack>
    </EnderecoProvider>
  );
}
