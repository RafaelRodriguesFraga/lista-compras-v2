import { createContext, ReactNode, useContext, useState } from "react";

interface ActiveListContextData {
  activeListId: string | null;
  setActiveListId: (id: string | null) => void;
}

const ActiveListContext = createContext<ActiveListContextData>({} as ActiveListContextData);

export const ActiveListProvider = ({ children }: { children: ReactNode }) => {
  const [activeListId, setActiveListId] = useState<string | null>("lista-teste-id"); // ID de teste inicial

  return <ActiveListContext.Provider value={{ activeListId, setActiveListId }}>{children}</ActiveListContext.Provider>;
};

export const useActiveList = () => {
  return useContext(ActiveListContext);
};
