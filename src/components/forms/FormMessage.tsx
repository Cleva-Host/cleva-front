export interface Message {
  type: "info" | "error" | "success";
  text: string;
}

interface FormMessageProps {
  id?: string;
  message: Message | null;
  /** the theme has two message styles: whois-lookup-message (default) and domain-checker-message */
  baseClass?: string;
  as?: "div" | "p";
}

/** Status line under a form, styled by the theme's existing message classes. */
export function FormMessage({ id, message, baseClass = "whois-lookup-message", as: Tag = "div" }: FormMessageProps) {
  const modifier = message && message.type !== "info" ? ` ${message.type}` : "";
  return (
    <Tag id={id} className={baseClass + modifier} hidden={!message} role="status" aria-live="polite">
      {message?.text}
    </Tag>
  );
}
