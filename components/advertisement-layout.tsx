import type { ReactNode } from "react";

type AdvertisementLayoutProps = {
  children: ReactNode;
};

/**
 * Auto ads owns placement and sizing. Keep this shared wrapper as a stable
 * integration point for optional manual units, but do not render empty rails
 * or placeholders while Auto ads is active.
 */
export function AdvertisementLayout({ children }: AdvertisementLayoutProps) {
  return <>{children}</>;
}
