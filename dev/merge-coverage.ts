import MCR from 'monocart-coverage-reports';
import fs from 'node:fs';

const SRC_REGEXP = /src\/.+\.(?:js|ts|tsx|jsx)$/; // Match /apps/siteV2/src/ in paths

const inputDir = ['./coverage/unit/raw', './coverage/e2e/raw'];

const coverageOptions: MCR.CoverageReportOptions = {
  name: 'Merged Coverage Report',
  inputDir,
  outputDir: './coverage/merged',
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
    const matches = filePath.match(SRC_REGEXP);
    if (matches) {
      return matches[0];
    }

    return filePath;
  },

  reports: [['v8'], ['console-details'], ['lcov']],
};

await new MCR.CoverageReport(coverageOptions).generate();
