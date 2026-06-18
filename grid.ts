import { te_cellWidth, te_cellHeight } from './init.ts';

export type CellIndex = 
{
    row: number,
    col: number,
};

export function getCellIndex(x: number, y: number): CellIndex 
{
    const col = Math.floor(x / te_cellWidth);
    const row = Math.floor(y / te_cellHeight);
    return { row, col };
}
