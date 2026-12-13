import { createContext, useContext, useState, type ReactNode } from 'react';

import type { Endereco } from '@/types/endereco';

// O endereço salvo precisa ser visto por mais de uma tela: o formulário
// grava, a lista ("Enviar para…") e os detalhes (frete) mostram. Por isso
// ele fica num contexto, acima do Stack, e não no estado de uma tela só.
// Fica só na memória: fechou o app, perdeu (não há persistência no escopo).
interface EnderecoContextValue {
  endereco: Endereco | null;
  salvarEndereco: (endereco: Endereco) => void;
}

const EnderecoContext = createContext<EnderecoContextValue | null>(null);

export function EnderecoProvider({ children }: { children: ReactNode }) {
  const [endereco, setEndereco] = useState<Endereco | null>(null);

  return (
    <EnderecoContext.Provider value={{ endereco, salvarEndereco: setEndereco }}>
      {children}
    </EnderecoContext.Provider>
  );
}

export function useEndereco(): EnderecoContextValue {
  const contexto = useContext(EnderecoContext);
  if (contexto === null) {
    throw new Error('useEndereco precisa estar dentro de <EnderecoProvider>.');
  }
  return contexto;
}
