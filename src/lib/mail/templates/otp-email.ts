import type { Locale } from "@/i18n/config";
import type { MailMessage } from "../send-mail";
import { baseLayout, mailColors as c, MAIL_DISPLAY_FONT } from "./base-layout";

export interface OtpCopy {
	subject: string;
	preheader: string;
	heading: string;
	intro: string;
	expires: string;
	copyHint: string;
	ignore: string;
	text: string;
}

/**
 * The code as one piece of text, so copying it gives exactly "123456"
 * (a box per digit made clients copy tabs or line breaks between digits).
 * Letter spacing keeps it easy to read; `user-select: all` makes one tap
 * select the whole code where the client supports it.
 */
function codeBlock(otp: string, hint: string) {
	const code = `<span style="display:inline-block;padding:14px 22px 14px 32px;font-family:${MAIL_DISPLAY_FONT};font-size:30px;line-height:36px;font-weight:700;letter-spacing:10px;color:${c.accent};background:${c.inset};border:1px solid ${c.border};border-radius:14px;user-select:all;-webkit-user-select:all;">${otp}</span>`;
	return `<div style="margin:0 0 10px;text-align:center;">${code}</div>
			<p style="margin:0 0 28px;font-size:12px;line-height:18px;color:${c.subtle};text-align:center;">${hint}</p>`;
}

/** A one-time code email in the recipient's language. */
export function otpEmail(
	copy: OtpCopy,
	locale: Locale,
	otp: string,
	expiresInMinutes: number,
): Pick<MailMessage, "subject" | "text" | "html"> {
	return {
		subject: copy.subject.replace("{otp}", otp),
		text: copy.text
			.replace("{otp}", otp)
			.replace("{minutes}", String(expiresInMinutes)),
		html: baseLayout({
			locale,
			preheader: copy.preheader.replace("{otp}", otp),
			content: `
			<h1 style="margin:0 0 12px;font-family:${MAIL_DISPLAY_FONT};font-size:24px;line-height:32px;font-weight:700;letter-spacing:-0.4px;color:${c.text};text-align:center;">${copy.heading}</h1>
			<p style="margin:0 0 32px;font-size:15px;line-height:24px;color:${c.muted};text-align:center;">${copy.intro}</p>
			${codeBlock(otp, copy.copyHint)}
			<p style="margin:0 0 28px;font-size:14px;line-height:22px;color:${c.text};text-align:center;">${copy.expires.replace("{minutes}", `<strong style="color:${c.accent};">${expiresInMinutes}</strong>`)}</p>
			<div style="height:1px;line-height:1px;font-size:0;background:${c.border};margin:0 0 20px;">&nbsp;</div>
			<p style="margin:0;font-size:13px;line-height:20px;color:${c.subtle};text-align:center;">${copy.ignore}</p>`,
		}),
	};
}
