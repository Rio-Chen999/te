import { pixelToNDC } from './utils.ts';
import { getIndexByChar } from './keyboard.ts';
import { te_buffer, te_cursorIndex, te_pad, te_bufferRange } from './buffer.ts';
import { drawBg, drawCursor, drawChar } from './draw.ts';
import { te_cellWidth, te_cellHeight, cursorFontBitmap, hlFontBitmap, te_row } from './init.ts';

export function handleEnter()
{
    const [cursorRow, cursorCol] = te_cursorIndex;
    let curLineBuffer = te_buffer[cursorRow];
    if (!curLineBuffer) te_buffer[cursorRow] = [];
    curLineBuffer = te_buffer[cursorRow];

    te_cursorIndex[0] += 1;
    const nextLineBuffer = te_buffer[cursorRow]!.splice(cursorCol);         
    te_buffer.splice(te_cursorIndex[0], 0, nextLineBuffer);
    te_cursorIndex[1] = 0;
    if (te_buffer.length.toString().length >= te_pad.v) {
        te_pad.v += 1;
    }
    rerender();
}

export function handleBackspace()
{
    const [cursorRow, cursorCol] = te_cursorIndex;
    if (cursorRow === 0 && cursorCol === 0) return;
    if (cursorCol === 0) {
        const lastCol = te_buffer[cursorRow - 1]!.length;
        te_buffer[cursorRow - 1] = te_buffer[cursorRow - 1]!.concat(te_buffer[cursorRow]!);
        te_buffer.splice(cursorRow, 1);
        te_cursorIndex[0] -= 1;
        te_cursorIndex[1] = lastCol;
        if (te_buffer.length.toString().length < te_pad.v - 1) {
            te_pad.v -= 1;
        }
        rerender();
        return;
    }
    if (te_buffer[cursorRow]) {
        const ch = te_buffer[cursorRow][cursorCol - 1]

        if (ch !== undefined) {
            te_buffer[cursorRow].splice(cursorCol - 1, 1); 
            te_cursorIndex[1] -= 1;
        }
        rerender();
    }
}

export function handleValidAscii(ch: string)
{
    const charIndex = getIndexByChar(ch);
    if (charIndex) {
        const bufferMinRow = te_bufferRange[0];
        let [cursorRow, _cursorCol] = te_cursorIndex;
        cursorRow += bufferMinRow;
        let curLineBuffer = te_buffer[cursorRow];
        if (!curLineBuffer ||!curLineBuffer.length) te_buffer[cursorRow] = [];
        curLineBuffer = te_buffer[cursorRow];

        if (te_cursorIndex[1] < curLineBuffer!.length) { // insert char
            te_buffer[cursorRow]!.splice(te_cursorIndex[1], 0, ch);
        } else {
            te_buffer[cursorRow]!.push(ch);
        }
        te_cursorIndex[1] += 1;
        rerender();
    }
}

export function calcBufferRange()
{
    const cursorRow = te_cursorIndex[0];
    if (cursorRow > te_bufferRange[1]) {
        te_bufferRange[0] = cursorRow - (te_row - 1);
        te_bufferRange[1] = cursorRow;
    }
    if (cursorRow < te_bufferRange[0]) {
        te_bufferRange[0] = cursorRow;
        te_bufferRange[1] = cursorRow + te_row - 1;
    }
}

export function renderBuffer()
{
    const displayRows: string[][] = te_buffer.slice(te_bufferRange[0], te_bufferRange[1]);
    for (let row = 0; row < displayRows.length; row++) {
        displayRows[row]!.map((chr, col) => {
            drawChar(getIndexByChar(chr)!, row, col);
        });
    }
}

export function cursorMove(am: [number, number])
{
    const [cursorRow, _cursorCol] = te_cursorIndex;
    // move to next line
    if ((am[0] === 1 && cursorRow === te_buffer.length - 1) || (am[0] === -1 && cursorRow === 0)) {
        return;
    }
    const nextLineBuffer = te_buffer[cursorRow + am[0]] || [];
    const curLineBuffer = te_buffer[cursorRow] || [];
    te_cursorIndex[0] = Math.min(te_buffer.length - 1, Math.max(0, te_cursorIndex[0] + am[0]));
    te_cursorIndex[1] = Math.min((am[0] === 1 || am[0] === -1) ? nextLineBuffer.length : curLineBuffer.length, Math.max(0, te_cursorIndex[1] + am[1]));
    rerender();
}

export function renderCursor()
{
    let [row, col] = te_cursorIndex;
    const cursorRow = Math.min(row, te_row - 1);
    const charIndex = getIndexByChar(te_buffer[row] ? te_buffer[row]![col] : undefined); 
    drawChar(charIndex || getIndexByChar(' ')!, cursorRow, col, cursorFontBitmap);
    // if (charIndex) {
    //     drawChar(charIndex, row, col, cursorFontBitmap);
    // } else {
    //     const pad = te_pad.v;
    //     const points = [
    //         ...pixelToNDC((col + pad) * te_cellWidth, row * te_cellHeight),
    //         ...pixelToNDC((col + pad) * te_cellWidth, (row + 1) * te_cellHeight),
    //         ...pixelToNDC((col + 1 + pad) * te_cellWidth, (row + 1) * te_cellHeight),
    //         ...pixelToNDC((col + 1 + pad) * te_cellWidth, (row + 1) * te_cellHeight),
    //         ...pixelToNDC((col + 1 + pad) * te_cellWidth, row * te_cellHeight),
    //         ...pixelToNDC((col + pad) * te_cellWidth, row * te_cellHeight),
    //     ];
    //     drawCursor(points);
    // }
}

function renderLineNumber()
{
    const start = Math.max(0, te_cursorIndex[0] + 1 - te_row);
    const pad = te_pad.v;
    for (let row = 0; row < Math.min(te_buffer.length, te_row); row++) {
        const rowNumArr = (row + 1 + start).toString().split('');
        for (let c = 0; c < rowNumArr.length; c++) {
            const charIndex = getIndexByChar(rowNumArr[c]!.toString());
            if (charIndex) drawChar(charIndex, row, c - pad, hlFontBitmap);
        }
    }
}

export function rerender() 
{
    drawBg();
    renderLineNumber();
    renderBuffer();
    renderCursor();
}

// TODO: performance optimization (dirty check, requestAnimationFrame, input throttling/debouncing)
// TODO: overflow scroll(vertical)
// TODO: file explorer
// TODO: save and load file
// TODO: line number(relative)
// TODO: status bar
// TODO: vim mode and some shortcut
// TODO: configurable
// TODO: and so on...
