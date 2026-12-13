import { Pressable, StyleSheet, Text } from 'react-native';

import { Cores, Espaco } from '@/constants/tema';

interface BotaoProps {
  rotulo: string;
  onPress: () => void;
  // "primario": azul cheio ("Comprar agora").
  // "secundario": azul claro ("Adicionar ao carrinho").
  variante?: 'primario' | 'secundario';
  desabilitado?: boolean;
}

export function Botao({ rotulo, onPress, variante = 'primario', desabilitado = false }: BotaoProps) {
  const secundario = variante === 'secundario';

  return (
    <Pressable
      onPress={onPress}
      disabled={desabilitado}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.botao,
        secundario && styles.botaoSecundario,
        pressed && styles.pressionado,
        desabilitado && styles.desabilitado,
      ]}>
      <Text style={[styles.rotulo, secundario && styles.rotuloSecundario]}>{rotulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Espaco.md,
    borderRadius: 6,
    backgroundColor: Cores.azul,
  },
  botaoSecundario: {
    backgroundColor: Cores.azulClaro,
  },
  pressionado: {
    opacity: 0.8,
  },
  desabilitado: {
    opacity: 0.4,
  },
  rotulo: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  rotuloSecundario: {
    color: Cores.azul,
  },
});
