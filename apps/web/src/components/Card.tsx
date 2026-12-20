import type { ReactNode } from "react";

import { Card as UICard, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Card({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <UICard>
      {title && (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}
      <CardContent>{children}</CardContent>
    </UICard>
  );
}
