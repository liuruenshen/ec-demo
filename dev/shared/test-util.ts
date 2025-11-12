import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR_NAME = path.dirname(fileURLToPath(import.meta.url));

const APP_ROOT_PATH = path.resolve(DIR_NAME, '../../');

const APP_SRC_PATH = path.resolve(APP_ROOT_PATH, 'src');

const SRC_REGEXP = /src\/.+\.(?:js|ts|tsx|jsx)$/;

export { APP_ROOT_PATH, APP_SRC_PATH, DIR_NAME, SRC_REGEXP };
