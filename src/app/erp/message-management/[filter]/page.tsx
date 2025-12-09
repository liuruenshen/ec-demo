import { SOCIAL_MESSAGE_SOURCES } from '@/const/socialMessages';
import { MessageManagementHeader } from '@/erp/components/ui/MessageManagementHeader';
import { SocialMessages } from '@/erp/components/ui/SocialMessages';
import {
  FilterCriteria,
  SocialMessageSortByField,
  SocialMessageSource,
} from '@/erp/types/socialMessages';
import { SortOrder } from '@/model/products';
import { filterSocialMessages } from '@/model/socialMessages';
import { decodeSearchParams } from '@/utils/searchParam';

interface PageMessageManagementProps {
  params: Promise<{ filter: string }>;
}

export default async function PageMessageManagement({
  params,
}: PageMessageManagementProps) {
  const filterParams = await params;

  const query = decodeSearchParams(filterParams.filter);
  const sources = (query.get('sources') ?? '')
    .split(',')
    .filter((item) =>
      SOCIAL_MESSAGE_SOURCES.includes(item as SocialMessageSource),
    ) as SocialMessageSource[];
  const sortByFirst = (query.get('sortByFirst') ||
    'sendingTime') as SocialMessageSortByField;
  const sortOrderFirst = (query.get('sortOrderFirst') as SortOrder) || 'asc';
  const sortBySecond = (query.get('sortBySecond') ||
    'source') as SocialMessageSortByField;
  const sortOrderSecond = (query.get('sortOrderSecond') as SortOrder) || 'asc';
  const keyword = query.get('keyword') || '';

  const filterCriteria: FilterCriteria = {
    sources,
    sortByFirst,
    sortOrderFirst,
    sortBySecond,
    sortOrderSecond,
    keyword,
  };

  const filteredMessages = await filterSocialMessages(filterCriteria);

  return (
    <div className="flex w-full flex-col items-stretch">
      <MessageManagementHeader filterCriteria={filterCriteria} />
      <SocialMessages socialMessages={filteredMessages} />
    </div>
  );
}
