import { SortOrder } from '@/model/products';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectProps } from '@mui/material/Select';
import { useMemo } from 'react';

interface Field {
  readonly name: string;
  readonly value: string;
}

interface Classes {
  readonly root?: string;
}

interface SlotProps {
  readonly fields: SelectProps;
  readonly order: SelectProps;
}

interface SortingControlProps<Fields extends readonly Field[]> {
  fields: Fields;
  selectedField?: Fields[number]['value'];
  selectedOrder?: SortOrder;
  onFieldChange: (field: Fields[number], index: number) => void;
  onOrderChange: (order: SortOrder) => void;
  classes?: Classes;
  slotProps?: SlotProps;
}

export function SortingControl<Fields extends readonly Field[]>({
  fields,
  selectedField,
  selectedOrder = 'asc',
  onFieldChange,
  onOrderChange,
  classes,
  slotProps,
}: SortingControlProps<Fields>) {
  const sortFields = useMemo(() => {
    return fields.map((field) => (
      <MenuItem key={field.value} value={field.value}>
        {field.name}
      </MenuItem>
    ));
  }, [fields]);

  return (
    <div
      className={`flex items-center justify-items-center gap-3 ${classes?.root ?? ''}`}
    >
      <FormControl className="w-1/2">
        <InputLabel id="product-sort-by-label" className="bg-white px-3">
          選擇排序欄位
        </InputLabel>
        <Select
          {...(slotProps?.fields ?? {})}
          labelId="product-sort-by-label"
          className="text-black"
          onChange={(e) => {
            const idx = fields.findIndex((f) => f.value === e.target.value);
            if (idx !== -1) {
              onFieldChange(fields[idx]!, idx);
            }
          }}
          value={selectedField}
        >
          {sortFields}
        </Select>
      </FormControl>
      <FormControl className="w-1/2">
        <InputLabel id="product-sort-order-label" className="bg-white px-3">
          選擇排序方式
        </InputLabel>
        <Select
          {...(slotProps?.order ?? {})}
          labelId="product-sort-order-label"
          className="text-black"
          onChange={(e) => onOrderChange(e.target.value as SortOrder)}
          value={selectedOrder}
        >
          <MenuItem value="asc">升冪</MenuItem>
          <MenuItem value="desc">降冪</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
