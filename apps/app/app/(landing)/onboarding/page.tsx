import { DEFAULT_WORKSPACE_NAME } from "@crm/auth/organization";
import type { Metadata } from "next";
import { AuthHeading, AuthShell } from "@/components/auth-shell";
import { OnboardingForm } from "./onboarding-form";
import { OnboardingShell } from "./onboarding-shell";

export const metadata: Metadata = {
	title: "Set up",
};

export const instant = false;

export default function OnboardingPage() {
	return (
		<OnboardingShell>
			<AuthShell>
				<AuthHeading
					title="Tell us about your company"
					description="Two things, once. The name is what the CRM calls you; the website is how the agent learns what you sell."
				/>

				<OnboardingForm placeholder={DEFAULT_WORKSPACE_NAME} />
			</AuthShell>
		</OnboardingShell>
	);
}
