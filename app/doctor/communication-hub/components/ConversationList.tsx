import { faComments } from "@fortawesome/free-solid-svg-icons";
import { SectionTitle } from "../../doctor-workspace/components/SectionTitle";
import { CommunicationEmptyState } from "./EmptyStates";
import { ConversationCard } from "./ConversationCard";
import type { Conversation } from "../types";

export function ConversationList({
  conversations,
  selectedConversation,
  onSelectConversation,
}: {
  conversations: Conversation[];
  selectedConversation: Conversation | null;
  onSelectConversation: (conversation: Conversation) => void;
}) {
  return (
    <section className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
      <SectionTitle
        icon={faComments}
        title="Conversation inbox"
        description={`${conversations.length} conversations`}
      />
      <div className="mt-4 space-y-2">
        {conversations.length ? (
          conversations.map((conversation) => (
            <ConversationCard
              key={conversation.id}
              conversation={conversation}
              selected={selectedConversation?.id === conversation.id}
              onSelect={onSelectConversation}
            />
          ))
        ) : (
          <CommunicationEmptyState
            title="No conversations"
            description="No conversations match your search or filters."
          />
        )}
      </div>
    </section>
  );
}
