"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** How far down (px) the visitor must scroll before the arrow appears. */
const SHOW_AFTER = 600;

interface ScrollToTopButtonProps {
	/** Already-translated accessible label (callers use different namespaces). */
	label: string;
	/** Colors of the button, so it matches the app or the public site. */
	className?: string;
}

/**
 * Floating arrow in the bottom-right corner that appears once the page has
 * been scrolled down and brings the visitor smoothly back to the top.
 * A page can push it above its own floating bar with `--floating-bar-offset`.
 */
export function ScrollToTopButton({
	label,
	className,
}: ScrollToTopButtonProps) {
	const [visible, setVisible] = useState(false);
	const reduceMotion = useReducedMotion();

	useEffect(() => {
		const onScroll = () => setVisible(window.scrollY > SHOW_AFTER);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const scrollUp = () =>
		window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

	return (
		<AnimatePresence>
			{visible && (
				<motion.button
					type="button"
					onClick={scrollUp}
					aria-label={label}
					title={label}
					initial={{ opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: 12 }}
					transition={{ duration: 0.25, ease: "easeOut" }}
					className={cn(
						"fixed right-4 bottom-[calc(1rem+var(--floating-bar-offset,0px))] z-50 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-xl transition-colors duration-300 sm:right-6 sm:bottom-[calc(1.5rem+var(--floating-bar-offset,0px))]",
						className,
					)}
				>
					<ArrowUp className="h-4 w-4" />
				</motion.button>
			)}
		</AnimatePresence>
	);
}
