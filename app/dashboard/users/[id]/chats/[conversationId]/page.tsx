import ChatHistoryDetailsView from "@/components/users/ChatHistoryDetailsView";

interface ChatHistoryDetailsPageProps {
  params: Promise<{ id: string; conversationId: string }>;
}

export default async function ChatHistoryDetailsPage({
  params,
}: ChatHistoryDetailsPageProps) {
  const { id, conversationId } = await params;

  return (
    <ChatHistoryDetailsView userId={id} conversationId={conversationId} />
  );
}
