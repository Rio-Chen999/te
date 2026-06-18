import { canvas } from "./init.ts";
import { redraw } from './draw.ts';
import { initListener } from "./listener.ts";

redraw();
initListener(canvas);
