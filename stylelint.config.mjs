const configuration = {
  extends: ['stylelint-config-standard'],
  plugins: ['./dev/stylelint/stylelint-custom-css-vars.mjs'],
  rules: {
    'custom-property-empty-line-before': null,
    'import-notation': null,
    'plugin/css-var-naming-rem': true,
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'tailwind',
          'apply',
          'responsive',
          'variants',
          'screen',
          'layer',
          'theme',
        ],
      },
    ],
  },
};

export default configuration;
