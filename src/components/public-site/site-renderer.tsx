import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { ScrollToTopButton } from "@/components/shared/scroll-to-top-button";
import { siteFontVariables } from "@/lib/public-site/fonts";
import { cn } from "@/lib/utils";
import type { SiteData } from "@/services/public-site/types";
import { SiteShell } from "./shared/site-shell";
import { initialSiteTheme, siteStyle } from "./site-theme";
import { TEMPLATE_REGISTRY } from "./templates/registry";

/**
 * Renders a complete site from a SiteData object using the chosen template.
 * Used by the public `/s/{slug}` page and by the dashboard preview (real or
 * demo data), so both always look identical.
 *
 * The site gets its own language (independent of the dashboard's) and its own
 * light/dark state (independent of the dashboard theme).
 */
export async function SiteRenderer({ site }: { site: SiteData }) {
	const { design, i18n, studio } = site;
	const { palette, Component } = TEMPLATE_REGISTRY[design.template];
	const messages = await getMessages({ locale: i18n.locale });
	const t = await getTranslations({
		locale: i18n.locale,
		namespace: "PublicSite.controls",
	});

	return (
		<NextIntlClientProvider
			locale={i18n.locale}
			// Client parts of the site only get what they use: the public-site
			// strings, plus the booking form's service types and field errors.
			messages={{
				PublicSite: messages.PublicSite,
				Validation: messages.Validation,
				Projects: { serviceTypes: messages.Projects.serviceTypes },
			}}
		>
			<SiteShell
				mode={design.themeMode}
				initialTheme={initialSiteTheme(design.themeMode)}
				storageKey={`auradesk-site-theme:${studio.name}`}
				studioSlug={studio.slug}
				lang={i18n.locale}
				style={siteStyle(design, palette)}
				className={cn(
					siteFontVariables,
					"site-bg site-fg site-body flex-1 scroll-smooth antialiased transition-colors duration-500",
				)}
			>
				<Component site={site} />
				<ScrollToTopButton
					label={t("backToTop")}
					className="site-glass site-fg site-border shadow-lg hover:site-accent-bg hover:site-accent-border"
				/>
			</SiteShell>
		</NextIntlClientProvider>
	);
}
