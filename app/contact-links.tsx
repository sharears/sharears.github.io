export const contactLinks = [
  { label: "Email", ariaLabel: "Email Sharear Saon", href: "mailto:sharearsaon@outlook.com", external: false },
  { label: "Google Scholar", ariaLabel: "Google Scholar profile", href: "https://scholar.google.com/citations?user=R4YwA5EAAAAJ&hl=en", external: true },
  { label: "GitHub", ariaLabel: "GitHub profile", href: "https://github.com/sharears", external: true },
  { label: "LinkedIn", ariaLabel: "LinkedIn profile", href: "https://www.linkedin.com/in/mdsharearsaon/", external: true },
  { label: "Twitter", ariaLabel: "Sharear Saon on X", href: "https://x.com/sharear_saon?s=11&t=6ZwlgSopy0pnPldGXmbaUA", external: true },
] as const;

type ContactLabel = (typeof contactLinks)[number]["label"];

export function ContactIcon({ label }: { label: ContactLabel }) {
  switch (label) {
    case "Email":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M3 5.5h18v13H3z" fill="none" stroke="currentColor" strokeWidth="1.7"/>
          <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/>
          </svg>
      );
    case "Google Scholar":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="m3 8.5 9-5 9 5-9 5z" fill="currentColor"/>
          <path d="M7 11.7v4.4c2.8 2.4 7.2 2.4 10 0v-4.4L12 14.5z" fill="currentColor"/>
          <path d="M20 9v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
      );
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M12 1C5.923 1 1 5.923 1 12c0 4.867 3.149 8.979 7.521 10.436.55.096.756-.233.756-.522 0-.262-.013-1.128-.013-2.049-2.764.509-3.479-.674-3.699-1.292-.124-.317-.66-1.293-1.127-1.554-.385-.207-.936-.715-.014-.729.866-.014 1.485.797 1.691 1.128.99 1.663 2.571 1.196 3.204.907.096-.715.385-1.196.701-1.471-2.448-.275-5.005-1.224-5.005-5.432 0-1.196.426-2.186 1.128-2.956-.111-.275-.496-1.402.11-2.915 0 0 .921-.288 3.024 1.128a10.193 10.193 0 0 1 2.75-.371c.936 0 1.871.123 2.75.371 2.104-1.43 3.025-1.128 3.025-1.128.605 1.513.221 2.64.111 2.915.701.77 1.127 1.747 1.127 2.956 0 4.222-2.571 5.157-5.019 5.432.399.344.743 1.004.743 2.035 0 1.471-.014 2.654-.014 3.025 0 .289.206.632.756.522C19.851 20.979 23 16.854 23 12c0-6.077-4.922-11-11-11Z"/>
          </svg>
      );
    case "LinkedIn":
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M0 1.15C0 .51.53 0 1.18 0h13.64C15.47 0 16 .51 16 1.15v13.7c0 .64-.53 1.15-1.18 1.15H1.18C.53 16 0 15.49 0 14.85zM4.94 13.39V6.17h-2.4v7.22zm.16-9.19c0-.76-.5-1.38-1.42-1.38-.88 0-1.46.62-1.46 1.38 0 .74.56 1.37 1.43 1.37.9 0 1.45-.63 1.45-1.37m3.69 9.19V9.36c0-.22.02-.43.08-.59.17-.43.57-.88 1.23-.88.87 0 1.22.67 1.22 1.64v3.86h2.4V9.25C13.72 7.03 12.54 6 10.96 6c-1.28 0-1.85.7-2.17 1.19V6.17h-2.4c.03.68 0 7.22 0 7.22z"/>
          </svg>
      );
    case "Twitter":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
      );
  }
}
