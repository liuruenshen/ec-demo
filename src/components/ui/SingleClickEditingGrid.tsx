'use client';

import {
  DataGrid,
  DataGridProps,
  GridCellModes,
  GridCellModesModel,
  GridCellParams,
  GridValidRowModel,
} from '@mui/x-data-grid';
import { useCallback, useState } from 'react';

// https://mui.com/x/react-data-grid/recipes-editing/#single-click-editing
export function SingleClickEditingGrid<R extends GridValidRowModel>(
  props: DataGridProps<R>,
) {
  const [cellModesModel, setCellModesModel] = useState<GridCellModesModel>({});

  const handleCellClick = useCallback(
    (params: GridCellParams, event: React.MouseEvent) => {
      if (!params.isEditable) {
        return;
      }

      // Ignore portal
      if (
        // eslint-disable-next-line
        (event.target as any).nodeType === 1 &&
        !event.currentTarget.contains(event.target as Element)
      ) {
        return;
      }

      const newCellModesModel: GridCellModesModel = {};
      for (const [id, entry] of Object.entries(cellModesModel)) {
        newCellModesModel[id] = {};
        for (const field of Object.keys(entry)) {
          newCellModesModel[id][field] = { mode: GridCellModes.View };
        }
      }

      newCellModesModel[params.id] ??= {};
      // @ts-expect-error newCellModesModel[params.id] is always defined
      newCellModesModel[params.id][params.field] = {
        mode: GridCellModes.Edit,
      };

      setCellModesModel(newCellModesModel);
    },
    [cellModesModel],
  );

  const handleCellModesModelChange = useCallback(
    (newModel: GridCellModesModel) => {
      setCellModesModel(newModel);
    },
    [],
  );

  return (
    <DataGrid
      {...props}
      cellModesModel={cellModesModel}
      onCellModesModelChange={handleCellModesModelChange}
      onCellClick={handleCellClick}
    />
  );
}
