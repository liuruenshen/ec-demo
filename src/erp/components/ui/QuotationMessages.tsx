import { saveQuotationMessageAction } from '@/actions/quotations';
import { QuotationDetail as QuotationDetailType } from '@/storefront/types/quotation';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import { useActionState, useEffect, useState, useTransition } from 'react';

interface QuotationMessagesProps {
  quotationDetail: QuotationDetailType;
  goToLastBuyerReply?: boolean;
  goToReplyMessageInput?: boolean;
}

export function QuotationMessages({
  quotationDetail,
  goToLastBuyerReply = false,
  goToReplyMessageInput = false,
}: QuotationMessagesProps) {
  const messages = quotationDetail?.messages;
  const [message, setMessage] = useState('');
  const [_state, action] = useActionState(saveQuotationMessageAction, null);
  const [_isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!goToLastBuyerReply || !messages || messages.length === 0) {
      return;
    }

    const lastBuyerMessageIndex = messages.findLastIndex(
      (item) => item.source === 'buyer',
    );

    if (lastBuyerMessageIndex === -1) {
      return;
    }

    const element = document.getElementById(
      `quotation-message-${quotationDetail.quotationUUID}-${lastBuyerMessageIndex}`,
    );

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [goToLastBuyerReply, quotationDetail.quotationUUID, messages]);

  useEffect(() => {
    if (!goToReplyMessageInput) {
      return;
    }

    const element = document.getElementById('quotation-messages-input');

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [goToReplyMessageInput]);

  return (
    <Paper className="flex w-full flex-col gap-4 p-4">
      <div className="w-full rounded-sm bg-slate-100 p-4">訊息記錄</div>
      {quotationDetail.messages?.map((msg, index) => {
        return (
          <div
            className="group flex w-full items-end gap-4 [&[data-source=buyer]]:justify-start [&[data-source=supplier]]:justify-end"
            data-source={msg.source}
            key={`quotation-message-${index}`}
            id={`quotation-message-${quotationDetail.quotationUUID}-${index}`}
          >
            <div className="w-3/4 rounded-md p-4 text-xl whitespace-pre-wrap group-[[data-source=buyer]]:order-1 group-[[data-source=buyer]]:bg-sky-100 group-[[data-source=supplier]]:order-2 group-[[data-source=supplier]]:bg-blue-100">
              {msg.content}
            </div>
            <div className="py-0 text-sm font-semibold group-[[data-source=buyer]]:order-2 group-[[data-source=supplier]]:order-1">
              {msg.date}
            </div>
          </div>
        );
      })}
      <div className="w-full rounded-sm bg-slate-100 p-4">輸入訊息</div>
      <div className="w-full">
        <TextField
          className="w-full"
          multiline
          rows={8}
          onChange={(e) => setMessage(e.target.value)}
          value={message}
        ></TextField>
      </div>
      <div className="flex w-full justify-end" id="quotation-messages-input">
        <Button
          variant="contained"
          onClick={() => {
            startTransition(() => {
              const formData = new FormData();
              formData.append('message', message);
              formData.append('quotationUUID', quotationDetail.quotationUUID);
              formData.append('source', 'supplier');
              action(formData);
            });
            setMessage('');
          }}
        >
          提交回應
        </Button>
      </div>
    </Paper>
  );
}
