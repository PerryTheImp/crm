"use client";

import type { MailboxProviderId } from "@crm/auth/scopes";
import { AuthHeading, AuthShell } from "@/components/auth-shell";
import { useSession } from "@crm/auth/client";
import { useRouter } from "next/navigation";
import { use, useEffect } from "react";
import { MagicLinkSignIn } from "./magic-link-sign-in";
import { SocialSignIn } from "./social-sign-in";
import { SsoSignIn } from "./sso-sign-in";

type SsoProvider = { providerId: string; name: string };

export type SignInOptions = {
	google: boolean;
	microsoft: boolean;
	providers: SsoProvider[];
};

export function SignIn({
	options,
	method,
}: {
	options: SignInOptions | null;
	method: string | undefined;
}) {
	const { data: session } = useSession();
	const router = useRouter();

	useEffect(() => {
		if (session) router.replace("/crm");
	}, [session, router]);

	const configured: MailboxProviderId[] = [];
	if (options?.google ?? true) configured.push("google");
	if (options?.microsoft ?? false) configured.push("microsoft");

	const providers = options?.providers ?? [];
	const insisted = configured.find((provider) => provider === method);
	const showSso = providers.length > 0 && insisted === undefined;
	const social =
		insisted !== undefined
			? [insisted]
			: providers.length === 0
				? configured
				: [];

	if (!showSso && social.length === 0) {
		return (
			<>
				<AuthHeading
					title="No way in yet"
					description="This CRM has no sign-in method configured, so nobody can get in — including you."
				/>
				<p className="text-center text-muted-foreground text-sm/5">
					Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET — or MICROSOFT_CLIENT_ID
					and MICROSOFT_CLIENT_SECRET — in the root .env file and restart. Your
					own identity provider can be added from Settings once somebody is
					signed in.
				</p>
			</>
		);
	}

	return (
		<>
			<AuthHeading
				title="Welcome back"
				description="Sign in with your account to continue."
			/>

			<MagicLinkSignIn />

			{showSso || social.length > 0 ? (
				<div className="relative my-4">
					<div className="absolute inset-0 flex items-center">
						<div className="w-full border-t border-border" />
					</div>
					<div className="relative flex justify-center text-xs uppercase">
						<span className="bg-background px-2 text-muted-foreground">
							Or
						</span>
					</div>
				</div>
			) : null}

			{showSso ? <SsoSignIn providers={providers} /> : null}
			{social.map((provider) => (
				<SocialSignIn key={provider} provider={provider} />
			))}
		</>
	);
}

export function SignInShell({
	optionsPromise,
	methodPromise,
}: {
	optionsPromise: Promise<SignInOptions | null>;
	methodPromise: Promise<string | undefined>;
}) {
	const options = use(optionsPromise);
	const method = use(methodPromise);
	return <SignIn options={options} method={method} />;
}
