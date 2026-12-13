import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Cores, Espaco } from '@/constants/tema';
import type { NomeIcone } from '@/types/icone';

// Pílula selecionável. Usada em dois lugares: nas categorias da lista e
// nas opções do formulário (estado e tipo de endereço).
interface ChipProps {
  rotulo: string;
  selecionado: boolean;
  onPress: () => void;
  icone?: NomeIcone;
}

export function Chip({ rotulo, selecionado, onPress, icone }: ChipProps) {
  const cor = selecionado ? Cores.azul : Cores.texto;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: selecionado }}
      style={({ pressed }) => [
        styles.chip,
        selecionado && styles.chipSelecionado,
        pressed && styles.pressionado,
      ]}>
      {icone ? <MaterialCommunityIcons name={icone} size={16} color={cor} /> : null}
      <Text style={[styles.rotulo, { color: cor }, selecionado && styles.rotuloSelecionado]}>
        {rotulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Espaco.xs,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Cores.borda,
    backgroundColor: Cores.superficie,
  },
  chipSelecionado: {
    borderColor: Cores.azul,
    backgroundColor: Cores.azulClaro,
  },
  pressionado: {
    opacity: 0.7,
  },
  rotulo: {
    fontSize: 14,
  },
  rotuloSelecionado: {
    fontWeight: '600',
  },
});
