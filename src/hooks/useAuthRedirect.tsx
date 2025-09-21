import { useEffect } from "react";
import { useRouter, useSegments } from "expo-router";
import { useAuth } from "./useAuth"; // Corrigido para usar o useAuth mais simples

export const useAuthRedirect = () => {
  // 1. Pegamos os dados do hook de autenticação
  const { user, loading } = useAuth();

  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    const inTabsGroup = segments[0] === "(tabs)";

    if (!user && inTabsGroup) {
      router.replace("/login");
    } else if (user && segments[0] === undefined) {
      // 👆 só redireciona pro /home se a pessoa estiver no index "/"
      router.replace("/home");
    }
  }, [user, segments, loading, router]);

  return { loading };
};
