import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthHeading, AuthShell } from "@/components/auth-shell";
import { getServerQueryClient, getServerTrpc } from "@/lib/trpc/server";
import { SignInShell, type SignInOptions } from "./sign-in-client";

export const metadata: Metadata = {
	title: "Sign in",
};

async function signInOptions(): Promise<SignInOptions | null> {
	try {
		return await getServerQueryClient().fetchQuery(
			getServerTrpc().sso.signInOptions.queryOptions(),
		);
	} catch (error) {
		console.error("Sign-in: could not read the sign-in options.", error);
		return null;
	}
}

async function methodFromParams(
	searchParams: Promise<{ method?: string }>,
): Promise<string | undefined> {
	return (await searchParams).method;
}

export default function SignInPage(props: PageProps<"/sign-in">) {
	const optionsPromise = signInOptions();
	const methodPromise = methodFromParams(props.searchParams);

	return (
		<AuthShell>
			<Suspense
				fallback={
					<AuthHeading
						title="Welcome back"
						description="Sign in with your account to continue."
					/>
				}
			>
				<SignInShell optionsPromise={optionsPromise} methodPromise={methodPromise} />
			</Suspense>
		</AuthShell>
	);
}
