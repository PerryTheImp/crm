"use client";

import { useSession } from "@crm/auth/client";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

export function OnboardingShell({ children }: { children: ReactNode }) {
	const { data: session, isPending } = useSession();
	const router = useRouter();

	useEffect(() => {
		if (!isPending && !session) router.replace("/sign-in");
	}, [session, isPending, router]);

	if (isPending) {
		return (
			<div className="flex min-h-svh items-center justify-center">
				<p className="text-muted-foreground text-sm">Loading…</p>
			</div>
		);
	}

	if (!session) return null;

	return <>{children}</>;
}
