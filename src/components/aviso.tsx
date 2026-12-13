import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { Cores, Espaco } from '@/constants/tema';
import type { NomeIcone } from '@/types/icone';

// Caixa de feedback dentro da própria tela. (Alert.alert não aparece na
// versão web do React Native, então o retorno visual é um componente.)
type TipoAviso = 'sucesso' | 'erro';

const ESTILO_DO_TIPO: Record<TipoAviso, { icone: NomeIcone; cor: string; fundo: string }> = {
  sucesso: { icone: 'check-circle', cor: Cores.verde, fundo: Cores.verdeClaro },
  erro: { icone: 'alert-circle', cor: Cores.vermelho, fundo: Cores.vermelhoClaro },
};

interface AvisoProps {
  tipo: TipoAviso;
  titulo: string;
  mensagem?: string;
}

export function Aviso({ tipo, titulo, mensagem }: AvisoProps) {
  const { icone, cor, fundo } = ESTILO_DO_TIPO[tipo];

  return (
    <View
      style={[styles.caixa, { backgroundColor: fundo, borderColor: cor }]}
      accessibilityLiveRegion="polite">
      <MaterialCommunityIcons name={icone} size={22} color={cor} />
      <View style={styles.textos}>
        <Text style={[styles.titulo, { color: cor }]}>{titulo}</Text>
        {mensagem ? <Text style={styles.mensagem}>{mensagem}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  caixa: {
    flexDirection: 'row',
    gap: Espaco.sm,
    padding: 12,
    borderRadius: 6,
    borderWidth: 1,
  },
  textos: {
    flex: 1,
    gap: 2,
  },
  titulo: {
    fontSize: 15,
    fontWeight: '600',
  },
  mensagem: {
    fontSize: 14,
    color: Cores.texto,
  },
});
