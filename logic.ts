import { pixelToNDC } from './utils.ts';
import { getIndexByChar } from './keyboard.ts';
import { te_buffer, te_cursorIndex } from './buffer.ts';
import { drawBg, drawCursor, drawChar, drawChar2 } from './draw.ts';
import { te_cellWidth, te_cellHeight } from "./init.ts";

export function handleEnter()
{
    const [cursorRow, cursorCol] = te_cursorIndex;
    let curLineBuffer = te_buffer[cursorRow];
    if (!curLineBuffer) te_buffer[cursorRow] = [];
    curLineBuffer = te_buffer[cursorRow];

    te_cursorIndex[0] += 1
    const nextLineBuffer = te_buffer[cursorRow]!.splice(cursorCol);         
    te_buffer.splice(te_cursorIndex[0], 0, nextLineBuffer);
    te_cursorIndex[1] = 0;

    rerender();
}

export function handleBackspace()
{
    const [cursorRow, _cursorCol] = te_cursorIndex;
    if (te_buffer[cursorRow]) {
        const popChar = te_buffer[cursorRow]!.pop();
        if (popChar !== undefined) te_cursorIndex[1] -= 1;
        rerender();
    }
}

export function handleValidAscii(ch: string)
{
    const charIndex = getIndexByChar(ch);
    if (charIndex) {
        const [cursorRow, _cursorCol] = te_cursorIndex;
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

export function renderBuffer()
{
    for (let row = 0; row < te_buffer.length; row++) {
        te_buffer[row]!.map((chr, col) => {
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




    // TODO: render char with cursor. ps: how to get pixel data: 1. use offscreenCanvas. 2. paser image in webassembly.
    // const [row, col] = te_cursorIndex;
    // const chr = te_buffer[row][col];
    // if (chr && chr !== ' ') {
    //     const charIndex = getIndexByChar(chr);
    //     if (charIndex) drawChar(charIndex, row, col); 
    // }
}

export function renderCursor()
{
    const [row, col] = te_cursorIndex;
    const points = [
        ...pixelToNDC(col * te_cellWidth, row * te_cellHeight),
        ...pixelToNDC(col * te_cellWidth, (row + 1) * te_cellHeight),
        ...pixelToNDC((col + 1) * te_cellWidth, (row + 1) * te_cellHeight),
        ...pixelToNDC((col + 1) * te_cellWidth, (row + 1) * te_cellHeight),
        ...pixelToNDC((col + 1) * te_cellWidth, row * te_cellHeight),
        ...pixelToNDC(col * te_cellWidth, row * te_cellHeight),
    ];
    drawCursor(points);
}

function rerender() 
{
    drawBg();
    renderBuffer();
    renderCursor();
}

// TODO: color characters (get and modify bitmap pixel data)
// TODO: line number(absolute and relative)
// TODO: mutlti line
// TODO: status bar
// TODO: vim mode and some shortcut
// TODO: save and load file
// TODO: file explorer
// TODO: configurable
// TODO: and so on...
