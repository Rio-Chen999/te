import { canvas, reAssignGlobal } from "./init.ts";
import { DPR } from './constant.ts';
import { redraw, drawBg } from './draw.ts';
import { getCellIndex } from './grid.ts';
import { cursorMove, renderCursor, handleBackspace, handleValidAscii, renderBuffer, handleEnter } from './logic.ts';

const events = 
{
    click: handleClick,
    keydown: handleKeyDown,
    focus: handleFocus,
    blur: handleBlur,
};

export function initListener(ele: HTMLElement) 
{
    Object.entries(events).map(([key, handler]) => {
        ele.addEventListener(key as keyof HTMLElementEventMap, handler as EventListener);
    });
    const observer = new ResizeObserver(handleResize);
    observer.observe(canvas);
}

function handleFocus(_e: FocusEvent)
{
    drawBg();
    renderBuffer();
    renderCursor();
}

function handleBlur()
{
}

function handleClick(_e: MouseEvent) 
{
    // const { row, col } = getCellIndex(e.offsetX * DPR, e.offsetY * DPR);
    // drawBg();
    // renderCursor(row, col);
}

function handleKeyDown(e: KeyboardEvent) 
{
    const { key } = e;
    let am: [number, number] = [0, 0];
    switch (key) {
        case 'Enter':
            handleEnter();
            break;
        case 'Backspace':
            handleBackspace();
            break;
        case 'ArrowUp':
            am = [-1, 0];
            cursorMove(am);
            break;
        case 'ArrowDown':
            am = [1, 0];
            cursorMove(am);
            break;
        case 'ArrowLeft':
            am = [0, -1];
            cursorMove(am);
            break;
        case 'ArrowRight':
            am = [0, 1];
            cursorMove(am);
            break;
        default:
            handleValidAscii(key);
            break;
    }
}

function handleResize(_e: ResizeObserverEntry[]) 
{
    reAssignGlobal();
    redraw();
    // console.log(e)
}
