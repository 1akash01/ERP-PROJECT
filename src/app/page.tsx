import { redirect } from "next/navigation";

import { getSessionRole } from "@/lib/session";

export default async function Page() {
  const role = await getSessionRole();

  redirect(role ? "/home" : "/login");
}
