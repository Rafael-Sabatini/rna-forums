// types/auth.types.ts
export interface DiscordUser {
  id: string;
  username: string;
  discriminator: string;
  avatar: string | null;
  email?: string;
  verified?: boolean;
  locale?: string;
  mfa_enabled?: boolean;
  flags?: number;
  premium_type?: number;
  public_flags?: number;
}

export interface DiscordTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token: string;
  scope: string;
}

export interface AuthContextType {
  user: DiscordUser | null;
  loading: boolean;
  login: (userData: DiscordUser, token: string) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}
