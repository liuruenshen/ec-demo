import {
  SOCIAL_MESSAGE_SOURCES,
  SOCIAL_MESSAGE_STATUS,
} from '@/const/socialMessages';
import { OrderStatus } from './order';

export type SocialMessageSource = (typeof SOCIAL_MESSAGE_SOURCES)[number];

export interface SocialMessageAuthor {
  firstName: string;
  lastName: string;
  profilePicUrl?: string;
  authorID: string;
  source: SocialMessageSource;
}

export interface PreviousConversation {
  me: boolean;
  msgUUID: string;
  message: string;
  sendingTime: string;
}

export interface SocialMessageFormat {
  source: SocialMessageSource;
  message: string;
  sendingTime: string;
  author: SocialMessageAuthor;
  msgUUID: string;
  previousConversations: PreviousConversation[];
  status: SocialMessageStatus;
  orderStatus?: OrderStatus;
  organizationUUID: string;
}

export type SocialMessageStatus = (typeof SOCIAL_MESSAGE_STATUS)[number];

export type SocialMessageSortByField = keyof Pick<
  SocialMessageFormat,
  'sendingTime' | 'source' | 'status'
>;

export interface FilterCriteria {
  sources: SocialMessageSource[];
  sortByFirst: SocialMessageSortByField;
  sortOrderFirst: 'asc' | 'desc';
  sortBySecond: SocialMessageSortByField;
  sortOrderSecond: 'asc' | 'desc';
  keyword?: string;
}
