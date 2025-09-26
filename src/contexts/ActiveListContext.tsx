import { getApp } from "@react-native-firebase/app";
import {
  collection,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  where,
} from "@react-native-firebase/firestore";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { useAuth } from "../hooks/useAuth";

const app = getApp();
const db = getFirestore(app);

interface ActiveListContextData {
  activeListId: string | null;
  setActiveListId: (id: string | null) => void;
}

const ActiveListContext = createContext<ActiveListContextData>(
  {} as ActiveListContextData
);

export const ActiveListProvider = ({ children }: { children: ReactNode }) => {
  const [activeListId, setActiveListId] = useState<string | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setActiveListId(null);
      return;
    }

    fetchLatestList();
  }, [user]);

  const fetchLatestList = async () => {
    try {
      const listsRef = collection(db, "lists");
      const lists = query(
        listsRef,
        where("userId", "==", user!.uid),
        orderBy("createdAt", "desc"),
        limit(1)
      );

      const querySnapshot = await getDocs(lists);

      if (!querySnapshot.empty) {
        const latestListId = querySnapshot.docs[0].id;
        console.log(
          "Última lista encontrada, definindo como ativa:",
          latestListId
        );
        setActiveListId(latestListId);
      } else {
        console.log("Nenhuma lista encontrada para este usuário.");
        setActiveListId(null);
      }
    } catch (error) {
      console.error("Erro ao buscar a última lista ativa:", error);
    }
  };

  return (
    <ActiveListContext.Provider value={{ activeListId, setActiveListId }}>
      {children}
    </ActiveListContext.Provider>
  );
};

export const useActiveList = () => {
  return useContext(ActiveListContext);
};
