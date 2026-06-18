import { DPR } from './constant.ts';
import { loadImageBitmap } from './utils.ts';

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

export const fontBitmap = await loadImageBitmap('font_1.png');
