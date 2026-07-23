import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getCurrentUser } from "@/lib/supabase/auth";

// Templates receive a fresh server render on navigation, unlike preserved layouts.
// This keeps the visual shell aligned with the authorization checks in leaf pages.
export default async function AppTemplate({ children }: Readonly<{ children: ReactNode }>) {
  const user = await getCurrentUser();
  const fullName = user?.user_metadata?.full_name;
  const userLabel = typeof fullName === "string" && fullName.trim() ? fullName : user?.email ?? null;

  return (
    <>
      <Header userLabel={userLabel} />
      {children}
      <Footer userLabel={userLabel} />
    </>
  );
}
