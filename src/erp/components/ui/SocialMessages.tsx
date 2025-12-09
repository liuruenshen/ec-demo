import { SocialMessageFormat } from '@/erp/types/socialMessages';
import { SocialMessage } from './SocialMessage';

interface SocialMessagesProps {
  socialMessages: SocialMessageFormat[];
}

export function SocialMessages({ socialMessages }: SocialMessagesProps) {
  return (
    <div className="flex w-full flex-col gap-4 p-8">
      {socialMessages.map((item) => (
        <SocialMessage
          key={item.msgUUID}
          source={item.source}
          message={item.message}
          sendingTime={item.sendingTime}
          author={item.author}
          msgUUID={item.msgUUID}
          previousConversations={item.previousConversations}
          status={item.status}
          organizationUUID={item.organizationUUID}
        />
      ))}
    </div>
  );
}
