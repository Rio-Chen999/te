export let te_buffer: string[][] = [];
export let te_cursorIndex: [number, number] = [0, 0];
export function getLineNumberWidth(): number
{
    return te_buffer.length.toString().length + 2;
}
