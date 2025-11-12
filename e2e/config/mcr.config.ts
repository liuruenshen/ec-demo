import MCR from 'monocart-coverage-reports';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as shared from '../../dev/shared/test-util.js';

/**
 * This code is copied from:
 * https://github.com/cenfun/playwright-coverage/tree/main
 */
const coverageOptions: MCR.CoverageReportOptions = {
  name: 'Coverage Report',
  outputDir: path.resolve(shared.APP_ROOT_PATH, './coverage/e2e'),
  reports: ['lcov', 'console-details', 'v8-json', 'raw'],
  sourceFilter: (sourcePath) => {
    if (sourcePath.includes('node_modules')) {
      return false;
    }

    if (sourcePath.includes('.d.ts')) {
      return false;
    }

    try {
      return sourcePath.includes('src/') && !!fs.statSync(sourcePath);
    } catch {
      return false;
    }
  },
  sourcePath: (filePath) => {
    const matches = filePath.match(shared.SRC_REGEXP);
    if (matches) {
      return matches[0];
    }

    return filePath;
  },
  all: {
    dir: shared.APP_SRC_PATH,
    filter(filePath) {
      return shared.SRC_REGEXP.test(filePath);
    },
  },
};

export default coverageOptions;
