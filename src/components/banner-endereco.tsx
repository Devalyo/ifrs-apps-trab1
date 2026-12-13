import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { Cores, Espaco } from '@/constants/tema';
import type { Endereco } from '@/types/endereco';
import { resumirEndereco } from '@/utils/formatacao';

// A faixa "Enviar para…" logo abaixo da busca. Sem endereço salvo, convida
// a cadastrar um; com endereço, mostra o resumo dele.
interface BannerEnderecoProps {
  endereco: Endereco | null;
  onPress: () => void;
}

export function BannerEndereco({ endereco, onPress }: BannerEnderecoProps) {
  const texto = endereco
    ? `Enviar para ${endereco.nome.split(' ')[0]} - ${resumirEndereco(endereco)}`
    : 'Informe seu CEP';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.banner, pressed && styles.pressionado]}>
      <MaterialCommunityIcons name="map-marker-outline" size={18} color={Cores.texto} />
      <Text style={styles.texto} numberOfLines={1}>
        {texto}
      </Text>
      <MaterialCommunityIcons name="chevron-right" size={18} color={Cores.texto} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Espaco.xs,
    paddingTop: Espaco.sm,
  },
  pressionado: {
    opacity: 0.6,
  },
  texto: {
    flexShrink: 1,
    fontSize: 13,
    color: Cores.texto,
  },
});
