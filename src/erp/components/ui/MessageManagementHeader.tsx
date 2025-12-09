'use client';

import LineAppIcon from '@/assets/icons/line-app.svg';
import ThreadsAppIcon from '@/assets/icons/threads-app.svg';
import {
  FilterCriteria,
  SocialMessageSortByField,
  SocialMessageSource,
} from '@/erp/types/socialMessages';
import { useClientRouting } from '@/hooks/useClientRouting';
import { SortingControl } from '@/storefront/components/ui/SortingControl';
import { encodeSearchParams } from '@/utils/searchParam';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import SearchIcon from '@mui/icons-material/Search';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useState } from 'react';

const SORT_FIELDS = [
  { name: '日期', value: 'sendingTime' },
  { name: '來源', value: 'source' },
  { name: '狀態', value: 'status' },
] as const;

interface MessageManagementHeaderProps {
  filterCriteria?: FilterCriteria;
}

export function MessageManagementHeader({
  filterCriteria,
}: MessageManagementHeaderProps) {
  const [sources, setSources] = useState<SocialMessageSource[]>(
    filterCriteria?.sources ?? [],
  );
  const [sortByFirst, setSortByFirst] = useState<SocialMessageSortByField>(
    filterCriteria?.sortByFirst ?? 'sendingTime',
  );
  const [sortOrderFirst, setSortOrderFirst] = useState<'asc' | 'desc'>(
    filterCriteria?.sortOrderFirst ?? 'asc',
  );
  const [sortBySecond, setSortBySecond] = useState<SocialMessageSortByField>(
    filterCriteria?.sortBySecond ?? 'status',
  );
  const [sortOrderSecond, setSortOrderSecond] = useState<'asc' | 'desc'>(
    filterCriteria?.sortOrderSecond ?? 'asc',
  );
  const [keyword, setKeyword] = useState(filterCriteria?.keyword ?? '');
  const { routingFunction } = useClientRouting();

  function search() {
    const params = new URLSearchParams();
    params.append('sources', sources.join(','));
    params.append('sortByFirst', sortByFirst);
    params.append('sortOrderFirst', sortOrderFirst);
    params.append('sortBySecond', sortBySecond);
    params.append('sortOrderSecond', sortOrderSecond);
    params.append('keyword', keyword);
    encodeSearchParams(params);
    routingFunction({ filter: encodeSearchParams(params) });
  }

  return (
    <header className="flex w-full flex-wrap items-center justify-start gap-10 bg-white p-6">
      <ToggleButtonGroup
        size="small"
        value={sources}
        onChange={(_, value: SocialMessageSource[]) => setSources(value)}
        aria-label="message sources"
      >
        <ToggleButton value="fb" aria-label="Facebook" className="!px-3">
          <FacebookIcon />
        </ToggleButton>
        <ToggleButton value="ig" aria-label="Instagram" className="!px-3">
          <InstagramIcon />
        </ToggleButton>
        <ToggleButton value="line" aria-label="Line" className="!px-3">
          <LineAppIcon className="h-6 w-6 fill-black/54" />
        </ToggleButton>
        <ToggleButton value="threads" aria-label="Threads" className="!px-3">
          <ThreadsAppIcon className="h-6 w-6 fill-black/54" />
        </ToggleButton>
      </ToggleButtonGroup>
      <div className="flex items-center gap-3">
        <div className="text-sm text-nowrap">排序一</div>
        <SortingControl<typeof SORT_FIELDS>
          classes={{ root: 'w-60' }}
          fields={SORT_FIELDS}
          selectedField={sortByFirst}
          selectedOrder={sortOrderFirst}
          onFieldChange={(field) => setSortByFirst(field.value)}
          onOrderChange={(order) => setSortOrderFirst(order)}
          slotProps={{
            fields: {
              size: 'small',
            },
            order: {
              size: 'small',
            },
          }}
        />
      </div>
      <div className="flex items-center gap-3">
        <div className="text-sm text-nowrap">排序二</div>
        <SortingControl<typeof SORT_FIELDS>
          classes={{ root: 'w-60' }}
          fields={SORT_FIELDS}
          selectedField={sortBySecond}
          selectedOrder={sortOrderSecond}
          onFieldChange={(field) => setSortBySecond(field.value)}
          onOrderChange={(order) => setSortOrderSecond(order)}
          slotProps={{
            fields: {
              size: 'small',
            },
            order: {
              size: 'small',
            },
          }}
        />
      </div>
      <TextField
        size="small"
        variant="standard"
        className="rounded-sm"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          },
        }}
      />
      <div className="flex flex-1 justify-end">
        <Button variant="contained" onClick={search}>
          檢視
        </Button>
      </div>
    </header>
  );
}
