import MCR from 'monocart-coverage-reports';
import coverageOptions from './mcr.config';

/**
 * This code is copied from:
 * https://github.com/cenfun/playwright-coverage/tree/main
 */
function globalSetup() {
  const mcr = MCR(coverageOptions);
  mcr.cleanCache();
}

export default globalSetup;
