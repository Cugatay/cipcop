'use client'

import { apiReact } from "@/trpc/react";

export default function Home() {
  const { data } = apiReact.user.getDashboard.useQuery();
  return <div>hey</div>;
}
