'use client';

import { saveRequestOfQuotationAction } from '@/actions/quotations';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import { useRouter } from 'next/navigation';
import { useActionState, useState } from 'react';

interface RequestForQuotationProps {
  productId: string;
}

export function RequestForQuotation({ productId }: RequestForQuotationProps) {
  const [quantity, setQuantity] = useState<number>(0);
  const [quotationDetail, setQuotationDetail] = useState<string>('');
  const [contactInfo, setContactInfo] = useState<string>('');
  const [other, setOther] = useState<string>('');
  const router = useRouter();
  const [_state, formAction, pending] = useActionState(
    saveRequestOfQuotationAction,
    null,
  );

  return (
    <Dialog
      ref={() => {
        document.body.style.overflow = 'auto';
      }}
      hideBackdrop={true}
      maxWidth="lg"
      open={true}
      classes={{
        container: 'justify-start',
        root: 'top-0 right-1/2 bottom-0 left-0',
      }}
    >
      <form action={formAction}>
        <DialogTitle className="p-4 text-center">詢價單</DialogTitle>
        <DialogContent className="grid w-100 grid-cols-1 items-center gap-2 xxl:w-200">
          <div className="text-lg font-semibold">產品數量</div>
          <div className="pb-4 font-semibold">
            <TextField
              fullWidth
              required
              type="number"
              onChange={(e) => setQuantity(Number(e.target.value))}
            />
          </div>
          <div className="text-lg font-semibold">報價細節</div>
          <div className="pb-4 font-semibold">
            <TextField
              fullWidth
              multiline
              required
              rows={5}
              onChange={(e) => setQuotationDetail(e.target.value)}
            />
          </div>
          <div className="text-lg font-semibold">聯絡資訊</div>
          <div className="pb-4 font-semibold">
            <TextField
              fullWidth
              multiline
              required
              rows={5}
              onChange={(e) => setContactInfo(e.target.value)}
            />
          </div>
          <div className="text-lg font-semibold">其它</div>
          <div className="font-semibold">
            <TextField
              fullWidth
              multiline
              rows={5}
              onChange={(e) => setOther(e.target.value)}
            />
          </div>
        </DialogContent>
        <DialogActions className="p-4">
          <input type="hidden" name="quantity" value={quantity} />
          <input type="hidden" name="quotationDetail" value={quotationDetail} />
          <input type="hidden" name="contactInfo" value={contactInfo} />
          <input type="hidden" name="other" value={other} />
          <input type="hidden" name="productId" value={productId} />
          <Button variant="outlined" onClick={() => router.back()}>
            取消
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={pending}
            loading={pending}
          >
            送出報價單
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
