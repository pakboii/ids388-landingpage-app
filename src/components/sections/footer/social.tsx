import * as React from "react";

import { Send, MessageCircle, Phone, Mail } from "lucide-react";


export type Social = {
  label: string;
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
};

// Lucide icon set may differ by version; use universally available icons.
export const socials: Social[] = [
  { label: "Telegram", href: "#", Icon: Send },
  { label: "Chat", href: "#", Icon: MessageCircle },
  { label: "Kontak", href: "#", Icon: Phone },
  { label: "Email", href: "#", Icon: Mail },
];

