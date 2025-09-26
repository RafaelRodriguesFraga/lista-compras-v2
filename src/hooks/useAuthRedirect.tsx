// src/hooks/useAuthRedirect.ts
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { useAuth } from "./useAuth";

export const useAuthRedirect = () => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/login");
    } else {
      router.replace("/home");
    }
  }, [user, loading, router]);

  return { loading };
};
