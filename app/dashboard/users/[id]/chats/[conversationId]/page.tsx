import { Suspense } from "react";
import ChatHistoryDetailsView from "@/components/users/ChatHistoryDetailsView";

interface ChatHistoryDetailsPageProps {
  params: Promise<{ id: string; conversationId: string }>;
}

async function ChatHistoryDetailsLoader({
  params,
}: ChatHistoryDetailsPageProps) {
  const { id, conversationId } = await params;

  return (
    <ChatHistoryDetailsView userId={id} conversationId={conversationId} />
  );
}

export default function ChatHistoryDetailsPage({
  params,
}: ChatHistoryDetailsPageProps) {
  return (
    <Suspense fallback={null}>
      <ChatHistoryDetailsLoader params={params} />
    </Suspense>
  );
}
