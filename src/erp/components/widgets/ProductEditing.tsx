'use client';

import { updateProductAction } from '@/actions/products';
import { SHIPPING_METHODS } from '@/const/products';
import {
  Product,
  ProductCharacteristicValue,
  ShippingMethod,
} from '@/storefront/types/product';
import {
  createProductCharacteristicValue,
  getProductCharacteristicValueType,
  normalizeProductCharacteristicValue,
  normalizeShippingMethods,
} from '@/utils/product';
import ClearIcon from '@mui/icons-material/Clear';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { useActionState, useState, useTransition } from 'react';
import { SnackAlert } from '../ui/SnackAlert';

interface ProductEditingProps {
  product: Product;
}

interface EditingProduct {
  name: string;
  depth: number;
  width: number;
  height: number;
  dimensionUnit: string;
  weight: number;
  weightUnit: string;
  supplierName: string;
  category: string;
  priceRanges: number[];
  currency: string;
  manufacturingDate?: string;
  characteristics: Product['characteristics'];
  shippingMethods: Product['shippingMethods'];
}

export function ProductEditing({ product }: ProductEditingProps) {
  const images = Array.from(new Set([product.url, ...(product.images || [])]));

  const [dimension, dimensionUnit] = product.dimension.split(' ');
  const [width, height, depth] = (dimension ?? '')
    .split('x')
    .map((d) => Number(d.trim() ?? 0)) as [number, number, number];
  const [weightStr, weightUnit] = product.weight.split(' ');
  const weight = Number(weightStr);
  const [newCharacteristicFieldName, setNewCharacteristicFieldName] =
    useState('');
  const [newCharacteristicFieldType, setNewCharacteristicFieldType] = useState<
    'string' | 'number'
  >('string');
  const [newCharacteristicFieldShape, setNewCharacteristicFieldShape] =
    useState<'single' | 'multiple'>('single');
  const [imageFiles, setImageFiles] = useState<File[]>([]);

  const [isPending, startTransition] = useTransition();
  const [_state, updateProduct] = useActionState(updateProductAction, null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const [editingProduct, setEditingProduct] = useState<EditingProduct>({
    ...product,
    weight,
    height,
    width,
    depth,
    dimensionUnit: dimensionUnit ?? 'cm',
    weightUnit: weightUnit ?? 'g',
    manufacturingDate: product.manufacturingDate,
  });

  function handleInputChange<K extends keyof EditingProduct>(
    field: K,
    value: EditingProduct[K],
  ) {
    setEditingProduct((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  return (
    <form
      encType="multipart/form-data"
      className="grid h-full w-full grid-cols-6 gap-4 bg-gray-100 p-6"
      onSubmit={(e) => {
        const formData = new FormData();
        e.preventDefault();
        formData.append('productUUID', product.productUUID);
        formData.append('name', editingProduct.name);
        formData.append(
          'weight',
          editingProduct.weight + ' ' + editingProduct.weightUnit,
        );
        formData.append(
          'dimension',
          `${editingProduct.depth}x${editingProduct.width}x${editingProduct.height} ${editingProduct.dimensionUnit}`,
        );
        formData.append('supplierName', editingProduct.supplierName);
        formData.append('manufacturingDate', product.manufacturingDate ?? '');
        formData.append('category', editingProduct.category);
        formData.append(
          'characteristics',
          JSON.stringify(editingProduct.characteristics),
        );
        formData.append(
          'priceRanges',
          JSON.stringify(editingProduct.priceRanges),
        );
        formData.append('currency', editingProduct.currency);
        formData.append('supplierUUID', product.supplierUUID);
        for (const file of imageFiles) {
          formData.append('images', file);
        }
        formData.append(
          'shippingMethods',
          JSON.stringify(editingProduct.shippingMethods),
        );

        startTransition(() => {
          updateProduct(formData);
        });
      }}
    >
      <div className="col-span-3 h-full rounded-md bg-gray-200 p-6">
        <ImageList cols={2} rowHeight={300} className="">
          {images.map((imageUrl) => (
            <ImageListItem key={imageUrl}>
              <img src={imageUrl} height={300} className="!h-75"></img>
            </ImageListItem>
          ))}
        </ImageList>
      </div>
      <div className="col-span-3 h-full rounded-md bg-gray-200 p-6">
        <div className="flex h-full flex-col items-center justify-start gap-4  p-4">
          <h2 className="text-lg tracking-wider">上傳新圖片</h2>
          <TextField
            required={images.length === 0}
            type="file"
            id="product-images-list"
            slotProps={{
              htmlInput: { accept: 'image/*', multiple: true },
            }}
            onChange={(e) => {
              setImageFiles(
                Array.from(
                  (e as React.ChangeEvent<HTMLInputElement>).target.files || [],
                ),
              );
            }}
          ></TextField>
        </div>
      </div>
      <div className="col-span-2 flex gap-4 rounded-md bg-gray-200 p-6">
        <TextField
          required
          label="產品名稱"
          variant="standard"
          fullWidth
          value={editingProduct.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
        />
      </div>
      <div className="col-span-2 flex gap-2 rounded-md bg-gray-200 p-6">
        <TextField
          required
          type="number"
          label="產品:長"
          variant="standard"
          fullWidth
          value={editingProduct.depth}
          onChange={(e) => handleInputChange('depth', Number(e.target.value))}
        />
        <TextField
          type="number"
          label="產品:寬"
          variant="standard"
          fullWidth
          value={editingProduct.width}
          onChange={(e) => handleInputChange('width', Number(e.target.value))}
        />
        <TextField
          required
          type="number"
          label="產品:高"
          variant="standard"
          fullWidth
          value={editingProduct.height}
          onChange={(e) => handleInputChange('height', Number(e.target.value))}
        />
        <TextField
          required
          label="單位"
          variant="standard"
          fullWidth
          value={editingProduct.dimensionUnit}
          onChange={(e) => handleInputChange('dimensionUnit', e.target.value)}
        />
      </div>
      <div className="col-span-2 flex gap-2 rounded-md bg-gray-200 p-6">
        <TextField
          required
          type="number"
          label="重量"
          variant="standard"
          fullWidth
          value={editingProduct.weight}
          onChange={(e) => handleInputChange('weight', Number(e.target.value))}
        />
        <TextField
          required
          label="單位"
          variant="standard"
          fullWidth
          value={editingProduct.weightUnit}
          onChange={(e) => handleInputChange('weightUnit', e.target.value)}
        />
      </div>
      <div className="col-span-2 flex gap-2 rounded-md bg-gray-200 p-6">
        <TextField
          required
          label="供應商名稱"
          variant="standard"
          fullWidth
          value={editingProduct.supplierName}
          onChange={(e) => handleInputChange('supplierName', e.target.value)}
        />
      </div>
      <div className="col-span-2 flex gap-2 rounded-md bg-gray-200 p-6">
        <TextField
          required
          label="類別"
          variant="standard"
          fullWidth
          value={editingProduct.category}
          onChange={(e) => handleInputChange('category', e.target.value)}
        />
      </div>
      <div className="col-span-2 flex gap-2 rounded-md bg-gray-200 p-6">
        <TextField
          required
          type="number"
          label="價格區間:下限"
          variant="standard"
          fullWidth
          value={editingProduct.priceRanges[0]}
          onChange={(e) => {
            const newPriceRanges = [...editingProduct.priceRanges];
            newPriceRanges[0] = Number(e.target.value);
            handleInputChange('priceRanges', newPriceRanges);
          }}
        />
        <TextField
          required
          type="number"
          label="價格區間:上限"
          variant="standard"
          fullWidth
          value={editingProduct.priceRanges[1]}
          onChange={(e) => {
            const newPriceRanges = [...editingProduct.priceRanges];
            newPriceRanges[1] = Number(e.target.value);
            handleInputChange('priceRanges', newPriceRanges);
          }}
        />
        <TextField
          required
          label="幣別"
          variant="standard"
          fullWidth
          value={editingProduct.currency}
          onChange={(e) => handleInputChange('currency', e.target.value)}
        />
      </div>
      <div className="col-span-2 flex [transform:translate(0_0)] gap-2 rounded-md bg-gray-200 p-6">
        <TextField
          slotProps={{
            inputLabel: {
              className: '![transform:translate(0,-10px)_scale(0.75)]',
            },
          }}
          placeholder=""
          label="製造日期"
          type="date"
          variant="standard"
          fullWidth
          value={editingProduct.manufacturingDate}
          onChange={(e) =>
            handleInputChange('manufacturingDate', e.target.value)
          }
        ></TextField>
      </div>
      <div className="col-span-2 flex gap-2 rounded-md bg-gray-200 p-6">
        <Select<ShippingMethod[]>
          required
          label="運送方式"
          fullWidth
          variant="standard"
          value={normalizeShippingMethods(editingProduct.shippingMethods)}
          multiple
          onChange={(e) =>
            handleInputChange(
              'shippingMethods',
              normalizeShippingMethods(e.target.value as ShippingMethod[]),
            )
          }
        >
          {SHIPPING_METHODS.map((method) => (
            <MenuItem key={method} value={method}>
              {method}
            </MenuItem>
          ))}
        </Select>
      </div>
      <div className="col-span-6 grid grid-cols-2 gap-2 rounded-md bg-gray-200 p-6">
        <div className="col-span-2 flex justify-end gap-4">
          <TextField
            value={newCharacteristicFieldName}
            size="small"
            onChange={(e) => {
              setNewCharacteristicFieldName(e.target.value);
            }}
          ></TextField>
          <Select
            size="small"
            className="w-30"
            value={newCharacteristicFieldShape}
            onChange={(e) => {
              setNewCharacteristicFieldShape(e.target.value);
            }}
          >
            <MenuItem value="single">單值欄位</MenuItem>
            <MenuItem value="multiple">多值欄位</MenuItem>
          </Select>
          <Select
            value={newCharacteristicFieldType}
            size="small"
            className="w-30"
            onChange={(e) => {
              setNewCharacteristicFieldType(e.target.value);
            }}
          >
            <MenuItem value="string">字串</MenuItem>
            <MenuItem value="number">數字</MenuItem>
          </Select>
          <Button
            variant="contained"
            onClick={() => {
              if (newCharacteristicFieldName.trim() === '') {
                setSnackbarMessage('屬性欄位名稱不能為空');
                setSnackbarOpen(true);
                return;
              }

              if (
                Object.hasOwnProperty.call(
                  editingProduct.characteristics,
                  newCharacteristicFieldName,
                )
              ) {
                setSnackbarMessage(
                  '屬性欄位名稱已存在, 請使用其他名稱或刪除後再新增',
                );
                setSnackbarOpen(true);
                return;
              }

              handleInputChange('characteristics', {
                ...editingProduct.characteristics,
                [newCharacteristicFieldName]: createProductCharacteristicValue(
                  newCharacteristicFieldShape,
                  newCharacteristicFieldType,
                ),
              });

              setNewCharacteristicFieldName('');
            }}
          >
            新增屬性欄位
          </Button>
        </div>
        {Object.entries(editingProduct.characteristics).map(([key, value]) => {
          return (
            <div
              key={key}
              className="grid grid-cols-[repeat(5,1fr)_auto] items-end gap-4 p-2"
            >
              {Array.isArray(value) ? (
                <div className="col-span-3 flex w-full flex-col justify-stretch">
                  {value.map(
                    (itemValue: ProductCharacteristicValue, index: number) => {
                      return (
                        <div
                          className="flex items-end gap-2"
                          key={`${key}-${index}`}
                        >
                          <TextField
                            type={
                              getProductCharacteristicValueType(value) ===
                              'number'
                                ? 'number'
                                : 'text'
                            }
                            label={key}
                            variant="standard"
                            fullWidth
                            value={String(itemValue)}
                            onChange={(e) => {
                              const target = e.target.value;
                              let value = editingProduct.characteristics[key];
                              value = typeof value === 'undefined' ? [] : value;
                              const newValue = [
                                ...(Array.isArray(value) ? value : [value]),
                              ];
                              newValue[index] = target;

                              handleInputChange('characteristics', {
                                ...editingProduct.characteristics,
                                [key]: normalizeProductCharacteristicValue(
                                  value,
                                  newValue,
                                ),
                              });
                            }}
                          />
                          <IconButton
                            classes={{ root: '!-mb-2' }}
                            onClick={() => {
                              const characteristics = {
                                ...editingProduct.characteristics,
                              };

                              if (
                                Array.isArray(characteristics[key]) &&
                                characteristics[key].length > 1
                              ) {
                                characteristics[key].splice(index, 1);
                              } else {
                                delete characteristics[key];
                              }

                              handleInputChange(
                                'characteristics',
                                characteristics,
                              );
                            }}
                          >
                            <ClearIcon />
                          </IconButton>
                        </div>
                      );
                    },
                  )}
                </div>
              ) : (
                <TextField
                  type={
                    getProductCharacteristicValueType(value) === 'number'
                      ? 'number'
                      : 'text'
                  }
                  className="col-span-4"
                  key={key}
                  label={key}
                  variant="standard"
                  fullWidth
                  value={String(value)}
                  onChange={(e) => {
                    handleInputChange('characteristics', {
                      ...editingProduct.characteristics,
                      [key]: normalizeProductCharacteristicValue(
                        value,
                        e.target.value,
                      ),
                    });
                  }}
                />
              )}
              <Select
                variant="standard"
                value={Array.isArray(value) ? 'multiple' : 'single'}
                onChange={(e) => {
                  const valueType = e.target.value;
                  if (valueType === 'multiple' && !Array.isArray(value)) {
                    handleInputChange('characteristics', {
                      ...editingProduct.characteristics,
                      [key]: [value] as string[] | number[],
                    });
                  } else if (valueType === 'single' && Array.isArray(value)) {
                    handleInputChange('characteristics', {
                      ...editingProduct.characteristics,
                      [key]: String(value[0]),
                    });
                  }
                }}
              >
                <MenuItem value="single">單值</MenuItem>
                <MenuItem value="multiple">多值</MenuItem>
              </Select>

              {Array.isArray(value) ? (
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => {
                    const valueType = getProductCharacteristicValueType(value);
                    if (valueType === 'number') {
                      handleInputChange('characteristics', {
                        ...editingProduct.characteristics,
                        [key]: [...(value as number[]), 0],
                      });
                    } else {
                      handleInputChange('characteristics', {
                        ...editingProduct.characteristics,
                        [key]: [...(value as string[]), ''],
                      });
                    }
                  }}
                >
                  新增值
                </Button>
              ) : null}
              <IconButton
                classes={{ root: '!-mb-1' }}
                onClick={() => {
                  const characteristics = { ...editingProduct.characteristics };
                  delete characteristics[key];

                  handleInputChange('characteristics', characteristics);
                }}
              >
                <DeleteForeverIcon />
              </IconButton>
            </div>
          );
        })}
      </div>
      <div className="col-span-6 flex justify-end gap-2 rounded-md bg-gray-200 p-6">
        <Button variant="contained" loading={isPending} type="submit">
          更新產品資訊
        </Button>
      </div>
      <SnackAlert
        open={snackbarOpen}
        setOpen={setSnackbarOpen}
        message={snackbarMessage}
      />
    </form>
  );
}
