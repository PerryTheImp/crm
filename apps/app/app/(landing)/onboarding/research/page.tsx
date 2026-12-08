import type { Metadata } from "next";
import { AuthHeading, AuthShell } from "@/components/auth-shell";
import { ResearchForm } from "./research-form";
import { ResearchShell } from "./research-shell";

export const metadata: Metadata = {
	title: "Research key",
};

export const instant = false;

export default function ResearchKeyPage() {
	return (
		<ResearchShell>
			<AuthShell>
				<AuthHeading
					title="Level up your CRM data"
					description="Power your research agent with Context to research every company added to your CRM."
				/>

				<ResearchForm />
			</AuthShell>
		</ResearchShell>
	);
}
