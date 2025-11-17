import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import { useState } from 'react';
import { useOutletContext } from 'react-router';
import { ProductDetailOutletContext } from '../types/productDetailOutletContext';

export function RequestForQuotation() {
  const context = useOutletContext<ProductDetailOutletContext>();
  const [quantity, setQuantity] = useState<number>(0);
  const [quotationDetail, setQuotationDetail] = useState<string>('');
  const [contactInfo, setContactInfo] = useState<string>('');
  const [other, setOther] = useState<string>('');

  return (
    <Dialog
      ref={() => {
        document.body.style.overflow = 'auto';
      }}
      hideBackdrop={true}
      maxWidth="lg"
      open={context.open}
      classes={{
        container: 'justify-start',
        root: 'top-0 right-1/2 bottom-0 left-0',
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void context.submitHandler({
            quantity,
            quotationDetail,
            contactInfo,
            other,
          });
        }}
      >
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
          <Button
            variant="outlined"
            onClick={() => void context.cancelHandler()}
          >
            取消
          </Button>
          <Button type="submit" variant="contained">
            送出報價單
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
