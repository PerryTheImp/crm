import { apiKeyClient } from "@better-auth/api-key/client";
import { ssoClient } from "@better-auth/sso/client";
import { genericOAuthClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

// Use NEXT_PUBLIC_API_URL in the browser so the state cookie is set on the
// api's origin (where Google OAuth redirects back to). Falling back to
// window.location.origin would route through Vercel, which puts the cookie
// on the vercel.app origin and breaks the OAuth state check on callback.
const baseURL =
	typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_URL
		? process.env.NEXT_PUBLIC_API_URL
		: globalThis.window?.location.origin;

export const authClient = createAuthClient({
	baseURL,
	plugins: [ssoClient(), genericOAuthClient(), apiKeyClient()],
});

export const { getSession, signIn, signOut, useSession } = authClient;

export type AuthClient = typeof authClient;
