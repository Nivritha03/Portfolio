/**
 * Utility to reliably launch email compose across all operating systems and browsers.
 * Standard `mailto:` often does nothing on Windows/Chrome when no native mail client (like Outlook or Windows Mail) is configured.
 * This helper first opens Gmail web compose in a new tab, and seamlessly falls back to `mailto:`.
 */
export function openEmailDraft(email: string = "nivritha.pola@gmail.com", subject: string = "Connecting via Portfolio", body: string = "Hi Nivritha,\n\n") {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  
  // Gmail Web direct compose URL (works 100% reliably in any browser on Windows/Mac/Linux)
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodedSubject}&body=${encodedBody}`;
  
  // Try opening Gmail web composer in a new tab
  const win = window.open(gmailUrl, "_blank", "noopener,noreferrer");
  
  // If popups are blocked or user is in a strict environment, also trigger standard mailto:
  if (!win || win.closed || typeof win.closed === "undefined") {
    window.location.href = `mailto:${email}?subject=${encodedSubject}&body=${encodedBody}`;
  }
}
