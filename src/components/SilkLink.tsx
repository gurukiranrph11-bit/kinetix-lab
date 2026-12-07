"use client";

import type { AnchorHTMLAttributes } from "react";
import Link, { type LinkProps } from "next/link";

type SilkLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    href: string;
  };

export function SilkLink({ href, children, ...props }: SilkLinkProps) {
  return (
    <Link href={href} prefetch={true} {...props}>
      {children}
    </Link>
  );
}
