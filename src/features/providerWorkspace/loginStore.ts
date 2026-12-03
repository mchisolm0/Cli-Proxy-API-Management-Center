import { create } from 'zustand';
import { apiClient } from '@/services/api/client';
import type { AuthFileItem } from '@/types';

/** Providers CLIProxyAPI can sign in to from the dashboard, in menu order. */
export const LOGIN_CHANNELS = ['claude', 'codex', 'meta', 'antigravity', 'kimi', 'xai', 'devin'];
export const canLogin = (channel: string) => LOGIN_CHANNELS.includes(channel);

/** `account` is set when repairing an existing credential rather than adding one. */
type LoginAccount = Pick<AuthFileItem, 'name' | 'email'>;
export type Login = {
  channel: string;
  account?: LoginAccount;
  attempt: number;
  connectionRevision: number;
};

/** The one sign-in in progress, shown inline above whichever page is open. */
export const useLogin = create<{
  login: Login | null;
  start: (channel: string, account?: LoginAccount) => void;
  close: () => void;
}>()((set) => ({
  login: null,
  start: (channel, account) =>
    set((state) => ({
      login: {
        channel,
        account: account && { name: account.name, email: account.email },
        attempt: (state.login?.attempt ?? 0) + 1,
        connectionRevision: apiClient.getConnectionRevision(),
      },
    })),
  close: () => set({ login: null }),
}));
