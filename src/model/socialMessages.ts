import {
  FilterCriteria,
  SocialMessageFormat,
} from '@/erp/types/socialMessages';
import fs from 'node:fs';
import path, { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const SOCIAL_MESSAGES_PATH = path.resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../',
  'data',
  'social-messages.json',
);
const readFileAsync = promisify(fs.readFile);

export async function getSocialMessages(organizationUUID: string) {
  const socialMessages = await readFileAsync(SOCIAL_MESSAGES_PATH, 'utf8');

  try {
    return (JSON.parse(socialMessages) as SocialMessageFormat[]).filter(
      (item) => item.organizationUUID === organizationUUID,
    );
  } catch {
    return [] as SocialMessageFormat[];
  }
}

export async function filterSocialMessages(
  organizationUUID: string,
  criteria: FilterCriteria,
) {
  const socialMessages = await getSocialMessages(organizationUUID);

  let filteredMessages = socialMessages;

  if (criteria.sources.length === 0) {
    criteria.sources = ['fb', 'ig', 'line', 'threads'];
  }

  filteredMessages = filteredMessages.filter(
    (msg) =>
      criteria.sources.includes(msg.source) &&
      (!criteria.keyword || msg.message.includes(criteria.keyword)),
  );

  filteredMessages.sort((a, b) => {
    const firstFieldA = a[criteria.sortByFirst];
    const firstFieldB = b[criteria.sortByFirst];

    const firstCompare = firstFieldA.localeCompare(firstFieldB);
    if (firstCompare !== 0) {
      return criteria.sortOrderFirst === 'asc' ? firstCompare : -firstCompare;
    }

    const secondFieldA = a[criteria.sortBySecond];
    const secondFieldB = b[criteria.sortBySecond];
    const secondCompare = secondFieldA.localeCompare(secondFieldB);
    return criteria.sortOrderSecond === 'asc' ? secondCompare : -secondCompare;
  });

  return filteredMessages;
}
