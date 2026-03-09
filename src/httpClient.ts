import { OAuth2Token } from "./tokens";
export type TokenState = OAuth2Token | Record<string, unknown> | null;

export class HttpClient {
  oauth2Token: TokenState = null;

  refreshOAuth2(): void {
    this.oauth2Token = new OAuth2Token("fresh-token", 10 ** 10);
  }

  request(
    method: string,
    path: string,
    opts?: { api?: boolean; headers?: Record<string, string> }
  ): { method: string; path: string; headers: Record<string, string> } {
    const api = opts?.api ?? false;
    const headers = opts?.headers ?? {};

    if (api) {
      // BUG: truthiness + instanceof check misses the "plain object" token case.

      //FIX: Refresh unless token is a valid non-expired OAuth2Token instance 
      const isValidToken = this.oauth2Token instanceof OAuth2Token && !this.oauth2Token.expired;
      
      isValidToken ? headers["Authorization"] = (this.oauth2Token as OAuth2Token).asHeader() :this.refreshOAuth2()

    }

    return { method, path, headers };
  }
}