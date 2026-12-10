import { requireAuth } from "@/modules/auth/actions";
import { ChatApp } from "@/modules/chat/components/chatApp";

export default async function Home() {
  await requireAuth();

  return <ChatApp />;
}
