import { MessageManagementHeader } from '@/erp/components/ui/MessageManagementHeader';
import { SocialMessages } from '@/erp/components/ui/SocialMessages';

export default function PageMessageManagement() {
  return (
    <div className="flex w-full flex-col items-stretch">
      <MessageManagementHeader />
      <SocialMessages socialMessages={[]} />
    </div>
  );
}
