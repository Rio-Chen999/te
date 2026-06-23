import { DPR } from './constant.ts';
import { getImagePixelData } from './utils.ts';

const teId = 'toyeditor';
export const canvas = document.getElementById(teId) as HTMLCanvasElement;
if (!canvas) throw Error(`Could not find element by id ${teId}`);
canvas.width = document.body.clientWidth * DPR;
canvas.height = document.body.clientHeight * DPR;

export const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as WebGLRenderingContext;
if (!gl) throw Error('could not get webgl context');

export let te_width = canvas.width;
export let te_height = canvas.height;
// font.png 256x128 col: 18 row: 7
export let te_cellWidth = Math.floor(256 / 18);
export let te_cellHeight = Math.floor(128 / 7);
export let te_row = Math.floor(te_height / te_cellHeight);
export let te_col = Math.floor(te_width / te_cellWidth);

export function reAssignGlobal() {
    canvas.width = document.body.clientWidth * DPR; 
    canvas.height = document.body.clientHeight * DPR; 
    te_width = canvas.width;
    te_height = canvas.height;
    te_col = Math.floor(te_width / te_cellWidth);
    te_row = Math.floor(te_height / te_cellHeight);
}

export const cursorVertexShaderSource = await (await fetch('./shaders/cursor/vertex.glsl')).text();
export const cursorFragmentShaderSource = await (await fetch('./shaders/cursor/fragment.glsl')).text();
export const fontVertexShaderSource = await (await fetch('./shaders/font/vertex.glsl')).text();
export const fontFragmentShaderSource = await (await fetch('./shaders/font/fragment.glsl')).text();

export const fontImageData = await getImagePixelData('font_1.png');
// export const fontBitmap = await loadImageBitmap('font_1.png');
export const fontBitmap = await createImageBitmap(fontImageData, {imageOrientation: 'flipY'});
const data = fontImageData.data;
const cursorFontImageData = new ImageData(Uint8ClampedArray.from(data), fontImageData.width, fontImageData.height);
const hlFontImageData = new ImageData(Uint8ClampedArray.from(data), fontImageData.width, fontImageData.height);
for (let i = 0; i < data.length; i += 4) {
    // fg
    if (data[i] === 255 && data[i + 1] === 255 && data[i + 2] === 255 && data[i + 3] === 255) {
        cursorFontImageData.data[i] = 0;
        cursorFontImageData.data[i + 1] = 0;
        cursorFontImageData.data[i + 2] = 0;

        hlFontImageData.data[i] = 206;
        hlFontImageData.data[i + 1] = 235;
        hlFontImageData.data[i + 2] = 0;
    };
    // bg
    if (data[i] === 0 && data[i + 1] === 0 && data[i + 2] === 0 && data[i + 3] === 255) {
        cursorFontImageData.data[i] = 206;
        cursorFontImageData.data[i + 1] = 235;
        cursorFontImageData.data[i + 2] = 0;
    };
}
export const cursorFontBitmap = await createImageBitmap(cursorFontImageData, {imageOrientation: 'flipY'});
export const hlFontBitmap = await createImageBitmap(hlFontImageData, {imageOrientation: 'flipY'});

