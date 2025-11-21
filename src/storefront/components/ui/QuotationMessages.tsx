'use client';

import { saveQuotationMessageAction } from '@/actions/quotations';
import { QuotationDetail } from '@/storefront/types/quotation';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import { useActionState, useEffect, useState } from 'react';

interface QuotationMessagesProps {
  quotation: QuotationDetail;
  quotationUUID: string;
  goToLastSupplierReply?: boolean;
  goToReplyMessageInput?: boolean;
}

export function QuotationMessages({
  quotation,
  quotationUUID,
  goToLastSupplierReply = false,
  goToReplyMessageInput = false,
}: QuotationMessagesProps) {
  const messages = quotation?.messages;
  const [message, setMessage] = useState('');
  const [_state, saveQuotationMessage, pending] = useActionState(
    saveQuotationMessageAction,
    null,
  );

  useEffect(() => {
    if (!goToLastSupplierReply || !messages || messages.length === 0) {
      return;
    }

    const lastSupplierMessageIndex = messages.findLastIndex(
      (item) => item.source === 'supplier',
    );

    if (lastSupplierMessageIndex === -1) {
      return;
    }

    const element = document.getElementById(
      `quotation-message-${quotationUUID}-${lastSupplierMessageIndex}`,
    );

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [goToLastSupplierReply, quotationUUID, messages]);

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
    <form action={saveQuotationMessage}>
      <Paper className="flex w-full flex-col gap-4 p-4">
        <div className="w-full rounded-sm bg-slate-100 p-4">訊息記錄</div>
        {quotation?.messages?.map((msg, index) => {
          return (
            <div
              className="group flex w-full items-end gap-4 [&[data-source=buyer]]:justify-end [&[data-source=supplier]]:justify-start"
              data-source={msg.source}
              key={`quotation-message-${index}`}
              id={`quotation-message-${quotationUUID}-${index}`}
            >
              <div className="w-3/4 rounded-md p-4 text-xl whitespace-pre-wrap group-[[data-source=buyer]]:order-2 group-[[data-source=buyer]]:bg-blue-100 group-[[data-source=supplier]]:order-1 group-[[data-source=supplier]]:bg-sky-100">
                {msg.content}
              </div>
              <div className="py-0 text-sm font-semibold group-[[data-source=buyer]]:order-1 group-[[data-source=supplier]]:order-2">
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
            required
          ></TextField>
        </div>
        <div className="flex w-full justify-end" id="quotation-messages-input">
          <input type="hidden" name="quotationUUID" value={quotationUUID} />
          <input type="hidden" name="source" value="buyer" />
          <input type="hidden" name="message" value={message} />
          <Button type="submit" loading={pending} variant="contained">
            提交回應
          </Button>
        </div>
      </Paper>
    </form>
  );
}
