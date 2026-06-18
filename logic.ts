import { pixelToNDC } from './utils.ts';
import { getIndexByChar } from './keyboard.ts';
import { te_buffer, te_curLine, te_cursorIndex } from './buffer.ts';
import { drawBg, drawCursor, drawChar } from './draw.ts';
import { te_cellWidth, te_cellHeight } from "./init.ts";

export function handleBackspace()
{
    if (te_buffer[te_curLine]) {
        const popChar = te_buffer[te_curLine]!.pop();
        if (popChar !== undefined) te_cursorIndex[1] -= 1;
        drawBg();
        renderBuffer();
        renderCursor();
    }
}

export function handleValidAscii(ch: string)
{
    const charIndex = getIndexByChar(ch);
    if (charIndex) {
        let curLineBuffer = te_buffer[te_curLine];
        if (!curLineBuffer ||!curLineBuffer.length) te_buffer[te_curLine] = [];
        curLineBuffer = te_buffer[te_curLine];

        if (te_cursorIndex[1] < curLineBuffer!.length) { // insert char
            te_buffer[te_curLine]!.splice(te_cursorIndex[1], 0, ch);
        } else {
            te_buffer[te_curLine]!.push(ch);
        }
        te_cursorIndex[1] += 1;
        drawBg();
        renderBuffer();
        renderCursor();
    }
}


export function renderBuffer()
{
    if (!te_buffer[te_curLine]) return
    te_buffer[te_curLine]!.map((chr, col) => {
        drawChar(getIndexByChar(chr)!, te_curLine, col);
    });
}

export function cursorMove(am: [number, number])
{
    const curLineBuffer = te_buffer[te_curLine] || [];
    te_cursorIndex[0] = Math.min(te_buffer.length, Math.max(0, te_cursorIndex[0] + am[0]));
    te_cursorIndex[1] = Math.min(curLineBuffer.length, Math.max(0, te_cursorIndex[1] + am[1]));
    drawBg();
    renderBuffer();
    renderCursor();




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

// TODO: mutlti line
// TODO: status bar
// TODO: line number(absolute and relative)
// TODO: save and load file
// TODO: file explorer
// TODO: vim mode and some shortcut
// TODO: configurable
// TODO: and so on...
