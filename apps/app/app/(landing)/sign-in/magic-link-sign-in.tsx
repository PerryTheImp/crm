"use client";

import { signIn } from "@crm/auth/client";
import { Button } from "@crm/ui/components/button";
import { Input } from "@crm/ui/components/input";
import { useState, type FormEvent } from "react";

type State = "idle" | "sending" | "sent" | "error";

export function MagicLinkSignIn() {
	const [email, setEmail] = useState("");
	const [state, setState] = useState<State>("idle");
	const [error, setError] = useState<string | null>(null);

	async function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (!email) return;

		setState("sending");
		setError(null);

		try {
			const { error: signInError } = await signIn.magicLink({
				email,
				callbackURL: `${window.location.origin}/onboarding`,
				errorCallbackURL: `${window.location.origin}/sign-in`,
			});
			if (signInError) {
				setError(signInError.message ?? "Could not send the magic link.");
				setState("error");
				return;
			}
			setState("sent");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Could not send the magic link.");
			setState("error");
		}
	}

	if (state === "sent") {
		return (
			<div className="space-y-2 text-center">
				<p className="font-medium text-foreground text-sm">
					Check your inbox.
				</p>
				<p className="text-muted-foreground text-sm">
					We sent a sign-in link to{" "}
					<span className="font-medium text-foreground">{email}</span>. The
					link expires in 5 minutes.
				</p>
			</div>
		);
	}

	return (
		<form className="space-y-3" onSubmit={onSubmit}>
			<label className="block" htmlFor="email">
				<span className="sr-only">Work email</span>
				<Input
					autoComplete="email"
					disabled={state === "sending"}
					id="email"
					name="email"
					onChange={(event) => setEmail(event.target.value)}
					placeholder="you@yourcompany.com"
					required
					type="email"
					value={email}
				/>
			</label>

			<Button
				className="w-full"
				disabled={state === "sending" || !email}
				type="submit"
			>
				{state === "sending" ? "Sending link…" : "Email me a sign-in link"}
			</Button>

			{error ? (
				<p className="text-center text-destructive text-sm" role="alert">
					{error}
				</p>
			) : null}
		</form>
	);
}
