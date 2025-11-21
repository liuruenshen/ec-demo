import { QUOTATION_STATE_MAP } from '@/const/quotations';
import { QuotationDetail } from '@/storefront/types/quotation';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';

interface QuotationStateProps {
  state: QuotationDetail['state'];
}

export function QuotationState({ state }: QuotationStateProps) {
  if (!state || state.length === 0) {
    return null;
  }

  return (
    <Stepper
      activeStep={state.length - 1}
      alternativeLabel
      orientation="horizontal"
    >
      {state.map((item) => (
        <Step
          key={item.date}
          completed={
            item.state !== 'buyer-rejected' &&
            item.state !== 'supplier-rejected'
          }
        >
          <StepLabel
            error={
              item.state === 'buyer-rejected' ||
              item.state === 'supplier-rejected'
            }
            classes={{ label: '!flex flex-col gap-2' }}
          >
            <span>{QUOTATION_STATE_MAP[item.state]}</span>
            <span>{item.date}</span>
          </StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}
