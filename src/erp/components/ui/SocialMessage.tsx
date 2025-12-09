import FBLargeIcon from '@/assets/icons/fb-large.svg';
import InstagramLargeIcon from '@/assets/icons/instagram-large.svg';
import LineLargeIcon from '@/assets/icons/line-large.svg';
import ThreadsLargeIcon from '@/assets/icons/threads-large.svg';
import { SocialMessageFormat } from '@/erp/types/socialMessages';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Avatar from '@mui/material/Avatar';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

type SocialMessageProps = SocialMessageFormat;

const SOURCE_ICONS = {
  fb: <FBLargeIcon className="h-6 w-6 fill-fb-blue" />,
  ig: <InstagramLargeIcon className="h-6 w-6" />,
  line: <LineLargeIcon className="h-6 w-6" />,
  threads: <ThreadsLargeIcon className="h-6 w-6" />,
} as const;

const MESSAGE_STATUS = [
  { label: '未讀', value: 'unread' },
  { label: '已讀', value: 'read' },
  { label: '已處理', value: 'processed' },
] as const;

export function SocialMessage({
  source,
  message,
  sendingTime,
  author,
  previousConversations,
  status,
  msgUUID,
}: SocialMessageProps) {
  const sourceIcon = SOURCE_ICONS[source];

  return (
    <Accordion>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel1a-content"
        id="panel1a-header"
      >
        <div className="grid w-full grid-cols-[repeat(4,auto)] items-stretch gap-6 rounded-md bg-white px-4">
          <div className="flex flex-row items-center border-r border-gray-300 pr-5">
            {sourceIcon}
          </div>
          <div className="flex flex-row items-center border-r border-gray-300 pr-5">
            <div className="flex items-center gap-3">
              <Avatar className="!h-14 !w-14" src={author.profilePicUrl} />
              <div className="whitespace-nowrap">{`${author.firstName} ${author.lastName}`}</div>
            </div>
          </div>
          <div className="flex flex-row items-center overflow-hidden border-r border-gray-300 pr-5">
            <div className="w-full overflow-hidden text-xl overflow-ellipsis whitespace-nowrap">
              {message}
            </div>
          </div>
          <div className="flex flex-row items-center pr-5">
            <div className="text-sm whitespace-nowrap">{sendingTime}</div>
          </div>
        </div>
      </AccordionSummary>
      <AccordionDetails className="flex flex-col gap-4">
        {previousConversations?.map((item, index) => {
          return (
            <div
              className="group flex w-full items-end gap-4 [&[data-me=false]]:justify-start [&[data-me=true]]:justify-end"
              data-me={item.me ? 'true' : 'false'}
              key={`conversation-message-${index}`}
              id={`quotation-message-${item.msgUUID}-${index}`}
            >
              <div className="max-w-3/4 rounded-md p-4 text-xl whitespace-pre-wrap group-[[data-me=false]]:order-1 group-[[data-me=false]]:bg-sky-100 group-[[data-me=true]]:order-2 group-[[data-me=true]]:bg-blue-100 group-[[data-me=true]]:text-right">
                {item.message}
              </div>
              <div className="py-0 text-sm font-semibold group-[[data-me=false]]:order-2 group-[[data-me=true]]:order-1">
                {item.sendingTime}
              </div>
            </div>
          );
        })}
        <hr className="w-full border-0 border-b border-gray-300 py-2"></hr>
        <div className="flex w-full justify-end p-2">
          <FormControl>
            <InputLabel id={`message-status-label-${msgUUID}`}>
              訊息狀態
            </InputLabel>
            <Select
              className="w-30"
              size="small"
              value={status}
              labelId={`message-status-label-${msgUUID}`}
              label="訊息狀態"
            >
              {MESSAGE_STATUS.map((status) => (
                <MenuItem key={status.value} value={status.value}>
                  {status.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
      </AccordionDetails>
    </Accordion>
  );
}
