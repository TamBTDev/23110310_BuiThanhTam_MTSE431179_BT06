import { useAuthGuard } from "../../../hooks/useAuthGuard";

export function useProfile() {
  const { user, checking, authorized } = useAuthGuard();

  return { user, checking, authorized };
}
