import MCR from 'monocart-coverage-reports';
import coverageOptions from './mcr.config';

/**
 * This code is copied from:
 * https://github.com/cenfun/playwright-coverage/tree/main
 */
async function globalTeardown() {
  const mcr = MCR(coverageOptions);
  await mcr.generate();
}

export default globalTeardown;
