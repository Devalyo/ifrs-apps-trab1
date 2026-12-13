import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { Cores, Espaco } from '@/constants/tema';

// Rótulo + TextInput + mensagem de erro (ou de ajuda).
// Estende TextInputProps: value, onChangeText, keyboardType, editable...
// são repassados ao TextInput com `...rest`, então o campo continua
// controlado por quem o usa.
interface CampoFormularioProps extends TextInputProps {
  rotulo: string;
  erro?: string;
  ajuda?: string;
}

export function CampoFormulario({ rotulo, erro, ajuda, style, ...rest }: CampoFormularioProps) {
  const desabilitado = rest.editable === false;

  return (
    <View style={styles.container}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <TextInput
        style={[
          styles.input,
          erro ? styles.inputComErro : null,
          desabilitado && styles.inputDesabilitado,
          style,
        ]}
        placeholderTextColor={Cores.textoSecundario}
        accessibilityLabel={rotulo}
        {...rest}
      />
      {erro ? (
        <Text style={styles.erro}>{erro}</Text>
      ) : ajuda ? (
        <Text style={styles.ajuda}>{ajuda}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Espaco.xs,
  },
  rotulo: {
    fontSize: 14,
    color: Cores.texto,
  },
  input: {
    height: 48,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#BFBFBF',
    backgroundColor: Cores.superficie,
    fontSize: 16,
    color: Cores.texto,
  },
  inputComErro: {
    borderColor: Cores.vermelho,
  },
  inputDesabilitado: {
    backgroundColor: Cores.fundo,
    color: Cores.textoSecundario,
  },
  erro: {
    fontSize: 12,
    color: Cores.vermelho,
  },
  ajuda: {
    fontSize: 12,
    color: Cores.textoSecundario,
  },
});
