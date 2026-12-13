import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Cores, Espaco } from '@/constants/tema';

// Componente controlado: quem usa guarda o texto no próprio estado e
// recebe cada alteração por `onChangeText`.
interface BarraDeBuscaProps {
  valor: string;
  onChangeText: (texto: string) => void;
  placeholder?: string;
}

export function BarraDeBusca({
  valor,
  onChangeText,
  placeholder = 'Buscar no Mercado Livre',
}: BarraDeBuscaProps) {
  return (
    <View style={styles.barra}>
      <MaterialCommunityIcons name="magnify" size={22} color={Cores.textoSecundario} />
      <TextInput
        style={styles.input}
        value={valor}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Cores.textoSecundario}
        returnKeyType="search"
        autoCorrect={false}
      />
      {valor.length > 0 ? (
        <Pressable onPress={() => onChangeText('')} hitSlop={8} accessibilityLabel="Limpar busca">
          <MaterialCommunityIcons name="close-circle" size={18} color={Cores.textoSecundario} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Espaco.sm,
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: Cores.superficie,
    // Sombra leve, como a barra do app original.
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.15)',
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    color: Cores.texto,
  },
});
