import type { ReactNode } from "react";

type AdvertisementLayoutProps = {
  children: ReactNode;
};

function AdvertisementSlot({ placement }: { placement: "left" | "right" }) {
  return (
    <aside className={`advertisement-rail advertisement-rail--${placement}`} aria-label={`${placement} sidebar advertisement`}>
      <div className="advertisement-slot" aria-label="Advertisement space">
        <span className="advertisement-label">Advertisement</span>
        <span className="advertisement-placeholder">Ad space</span>
      </div>
    </aside>
  );
}

export function AdvertisementLayout({ children }: AdvertisementLayoutProps) {
  return (
    <div className="advertisement-layout">
      <AdvertisementSlot placement="left" />
      <div className="advertisement-main">{children}</div>
      <AdvertisementSlot placement="right" />
    </div>
  );
}
