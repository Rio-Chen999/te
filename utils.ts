import {te_width, te_height} from './init.ts';

export async function loadImageBitmap(src: string): Promise<ImageBitmap>
{
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.src = src;
        image.onload = () =>
        {
            createImageBitmap(image, {imageOrientation: 'flipY'}).then(bitmap => {
                resolve(bitmap);
            }).catch(e => {
                console.error(e);
                reject(e);
            });
        }
    });
}

export async function loadImage(src: string): Promise<HTMLImageElement>
{
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.src = src;
        image.onload = () =>
        {
            resolve(image);
        }
        image.onerror = (e) =>
        {
            console.error(e);
            reject(e);
        }
    });
}

export async function getImagePixelData(src: string): Promise<ImageData>
{
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = src;
        img.crossOrigin = 'Anonymous';
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            if (!ctx) reject(new Error('could not get 2d context'));
            canvas.width = img.width;
            canvas.height = img.height;
            ctx!.drawImage(img, 0, 0);

            const imageData = ctx!.getImageData(0, 0, img.width, img.height);
            resolve(imageData);
        };
    });
}

export function pixelToNDC(x: number, y: number): [x: number, y: number]
{
    return [(x / te_width) * 2 - 1, -((y / te_height) * 2 - 1)];
}

export function createShader(gl: WebGLRenderingContext, type: GLenum, source: string): WebGLShader | null
{
    const shader = gl.createShader(type);
    if (!shader) {
        throw Error(`could not create ${type} shader.`);
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('An error occurred compiling the shaders:' + gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
    }

    return shader;
}

export function createProgram(gl: WebGLRenderingContext, vShaderSource: string, fShaderSource: string): WebGLProgram | null
{
    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vShaderSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fShaderSource);
    if (!vertexShader || !fragmentShader) return null;
    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error('Unable to initialize the shader program: ' + gl.getProgramInfoLog(program));
        return null;
    }
    return program;
}
