// services/discordAuth.ts
import axios from "axios";
import type { AxiosResponse } from "axios";
import { DISCORD_CONFIG } from "../config/discordConfig";
import type { DiscordUser, DiscordTokenResponse } from "../types/auth.types";

export const discordAuthService = {
  getAuthUrl: (): string => {
    const params = new URLSearchParams({
      client_id: DISCORD_CONFIG.clientId,
      redirect_uri: DISCORD_CONFIG.redirectUri,
      response_type: "code",
      scope: DISCORD_CONFIG.scopes.join(" "),
    });

    return `${DISCORD_CONFIG.authorizationUrl}?${params.toString()}`;
  },

  exchangeCode: async (code: string): Promise<DiscordTokenResponse> => {
    try {
      const params = new URLSearchParams({
        client_id: DISCORD_CONFIG.clientId,
        client_secret: DISCORD_CONFIG.clientSecret,
        grant_type: "authorization_code",
        code: code,
        redirect_uri: DISCORD_CONFIG.redirectUri,
      });

      const response: AxiosResponse<DiscordTokenResponse> = await axios.post(
        DISCORD_CONFIG.tokenUrl,
        params,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        },
      );

      return response.data;
    } catch (error) {
      console.error("Error exchanging code:", error);
      throw error;
    }
  },

  getUserInfo: async (accessToken: string): Promise<DiscordUser> => {
    try {
      const response: AxiosResponse<DiscordUser> = await axios.get(
        DISCORD_CONFIG.userInfoUrl,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      return response.data;
    } catch (error) {
      console.error("Error fetching user info:", error);
      throw error;
    }
  },
};
