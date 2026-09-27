import type { ReactNode } from "react";

type SiteMainProps = {
  children: ReactNode;
};

export function SiteMain({ children }: SiteMainProps) {
  return <main>{children}</main>;
}