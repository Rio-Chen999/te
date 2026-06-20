import { gl, cursorVertexShaderSource, cursorFragmentShaderSource, fontVertexShaderSource, fontFragmentShaderSource, fontBitmap, te_row, te_col, cursorFontImageData } from './init.ts';
import { config } from './config.ts';
import { createProgram } from './utils.ts';

export function redraw() 
{
    drawBg();
}

export function drawBg()
{
    const { r, g, b, a } = config.bg;
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.clearColor(r, g, b, a);
    gl.clear(gl.COLOR_BUFFER_BIT);
}

const fontProgram = createProgram(gl, fontVertexShaderSource, fontFragmentShaderSource);
// font.png 256x128 col: 18 row: 7
const w = 1 / 18;
const h = 1 / 7;
const cw = 2 / te_col;
const ch = 2 / te_row
export function drawChar(charIndex: [number, number], row: number, col: number)
{
    if (!fontProgram) {
        throw Error('could not create program of font.');
    }
    gl.useProgram(fontProgram);

    // vertex.x, vertex.y, texCoord.x, texCoord.y
    const verticesTexCoords = new Float32Array([
        col * cw - 1, -(row * ch - 1), charIndex[0] * w, (charIndex[1] + 1) * h,
        col * cw - 1, -((row + 1) * ch - 1), charIndex[0] * w, charIndex[1] * h,
        (col + 1) * cw - 1, -(row * ch - 1), (charIndex[0] + 1) * w, (charIndex[1] + 1) * h,
        (col + 1) * cw - 1, -((row + 1) * ch -1), (charIndex[0] + 1) * w, charIndex[1] * h,
    ]);
    const ESIZE = verticesTexCoords.BYTES_PER_ELEMENT;
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, verticesTexCoords, gl.STATIC_DRAW);

    const a_Position = gl.getAttribLocation(fontProgram, 'a_Position');
    gl.vertexAttribPointer(a_Position, 2, gl.FLOAT, false, ESIZE * 4, 0);
    gl.enableVertexAttribArray(a_Position);

    const a_TexCoord = gl.getAttribLocation(fontProgram, 'a_TexCoord');
    gl.vertexAttribPointer(a_TexCoord, 2, gl.FLOAT, false, ESIZE * 4, ESIZE * 2);
    gl.enableVertexAttribArray(a_TexCoord);
    
    const texture = gl.createTexture();
    const u_Sampler = gl.getUniformLocation(fontProgram, 'u_Sampler');

    // FILP_Y will useless when using Imagebitmap, need to set option 'imageOrientation' to 'fileY' in create Imagebitmap.
    // gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);

    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fontBitmap);
    gl.uniform1i(u_Sampler, 0);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

export function drawChar2(charIndex: [number, number], row: number, col: number)
{
    if (!fontProgram) {
        throw Error('could not create program of font.');
    }
    gl.useProgram(fontProgram);

    // vertex.x, vertex.y, texCoord.x, texCoord.y
    const verticesTexCoords = new Float32Array([
        col * cw - 1, -(row * ch - 1), charIndex[0] * w, (charIndex[1] + 1) * h,
        col * cw - 1, -((row + 1) * ch - 1), charIndex[0] * w, charIndex[1] * h,
        (col + 1) * cw - 1, -(row * ch - 1), (charIndex[0] + 1) * w, (charIndex[1] + 1) * h,
        (col + 1) * cw - 1, -((row + 1) * ch -1), (charIndex[0] + 1) * w, charIndex[1] * h,
    ]);
    const ESIZE = verticesTexCoords.BYTES_PER_ELEMENT;
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, verticesTexCoords, gl.STATIC_DRAW);

    const a_Position = gl.getAttribLocation(fontProgram, 'a_Position');
    gl.vertexAttribPointer(a_Position, 2, gl.FLOAT, false, ESIZE * 4, 0);
    gl.enableVertexAttribArray(a_Position);

    const a_TexCoord = gl.getAttribLocation(fontProgram, 'a_TexCoord');
    gl.vertexAttribPointer(a_TexCoord, 2, gl.FLOAT, false, ESIZE * 4, ESIZE * 2);
    gl.enableVertexAttribArray(a_TexCoord);
    
    const texture = gl.createTexture();
    const u_Sampler = gl.getUniformLocation(fontProgram, 'u_Sampler');

    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);

    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cursorFontImageData);
    gl.uniform1i(u_Sampler, 0);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

const cursorProgram = createProgram(gl, cursorVertexShaderSource, cursorFragmentShaderSource);
export async function drawCursor(points: number[]) 
{
    if (!cursorProgram) {
        throw Error('could not create program of cursor.');
    }
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = new Float32Array(points);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    const numComponents = 2;
    const type = gl.FLOAT;
    const normalize = false;
    const stride = 0;
    const offset = 0;
    gl.useProgram(cursorProgram);
    const a_position = gl.getAttribLocation(cursorProgram, 'a_position');
    gl.enableVertexAttribArray(a_position);
    gl.vertexAttribPointer(a_position, numComponents, type, normalize, stride, offset);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 6);
}
