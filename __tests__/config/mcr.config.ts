import MCR from 'monocart-coverage-reports';
import * as shared from '../../dev/shared/test-util.js';

const coverageOptions: MCR.CoverageReportOptions = {
  // logging: 'debug',
  name: 'Unit Coverage Report',
  outputDir: './coverage/unit',

  reports: ['console-details', 'v8', 'raw'],

  entryFilter: {
    '**/src/**': true,
  },
  all: {
    dir: shared.APP_SRC_PATH,
    filter(filePath) {
      return shared.SRC_REGEXP.test(filePath);
    },
  },
};

export default coverageOptions;
