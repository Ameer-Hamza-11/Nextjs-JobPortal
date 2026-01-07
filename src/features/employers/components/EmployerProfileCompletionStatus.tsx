import { ShieldAlertIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentEmployerProfile } from "@/features/servers/employer.queries";

export async function EmployerProfileCompletionStatus() {
  const currentEmployer = await getCurrentEmployerProfile();
  if (!currentEmployer) return redirect("/login");
  if (currentEmployer.isProfileCompleted) {
    return null;
  }
  return (
    <div className="flex w-full flex-col gap-6">
      <Item variant="destructive">
        <ItemMedia variant="icon" className="bg-destructive">
          <ShieldAlertIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Incomplete Profile</ItemTitle>
          <ItemDescription className="text-white/80">
            You haven't completed your employer profile yet. Complete your
            profile to attract more candidates and post job listings.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="destructive" asChild>
            <Link href="/employer-dashboard/settings">Complete Profile</Link>
          </Button>
        </ItemActions>
      </Item>
    </div>
  );
}
