import type { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

// O nome de um ícone do MaterialCommunityIcons ('cellphone', 'laptop'...).
// Tirado das props do próprio componente: se um dado mockado usar um nome
// que não existe, o TypeScript acusa o erro.
export type NomeIcone = ComponentProps<typeof MaterialCommunityIcons>['name'];
