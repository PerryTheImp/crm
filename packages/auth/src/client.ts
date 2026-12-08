import { apiKeyClient } from "@better-auth/api-key/client";
import { ssoClient } from "@better-auth/sso/client";
import { magicLinkClient } from "better-auth/client/plugins";
import { genericOAuthClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

// Same-origin (Vercel) so the state cookie is set on the vercel.app domain,
// then sent on Google's redirect back to vercel.app/api/auth/callback/google
// (the api's redirect_uri, since api's API_URL points to Vercel). Vercel's
// catch-all route proxies the callback to the api, which reads the cookie.
export const authClient = createAuthClient({
	baseURL: globalThis.window?.location.origin,
	plugins: [ssoClient(), genericOAuthClient(), magicLinkClient(), apiKeyClient()],
});

export const { getSession, signIn, signOut, useSession } = authClient;

export type AuthClient = typeof authClient;
