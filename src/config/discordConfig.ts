// config/discordConfig.ts
export interface DiscordConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  scopes: string[];
  authorizationUrl: string;
  tokenUrl: string;
  userInfoUrl: string;
}

export const DISCORD_CONFIG: DiscordConfig = {
  clientId: import.meta.env.VITE_DISCORD_CLIENT_ID || "",
  clientSecret: import.meta.env.VITE_DISCORD_CLIENT_SECRET || "",
  redirectUri:
    import.meta.env.VITE_DISCORD_REDIRECT_URI ||
    "http://localhost:3000/auth/callback",
  scopes: ["identify", "email"],
  authorizationUrl: "https://discord.com/api/oauth2/authorize",
  tokenUrl: "https://discord.com/api/oauth2/token",
  userInfoUrl: "https://discord.com/api/users/@me",
};
