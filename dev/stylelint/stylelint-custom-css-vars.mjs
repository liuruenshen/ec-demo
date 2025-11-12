// Stylelint custom rule: enforce CSS variable naming and value unit
import stylelint from 'stylelint';

const ruleName = 'plugin/css-var-naming-rem';
const messages = stylelint.utils.ruleMessages(ruleName, {
  expected: (varName, value) =>
    `CSS variable "${varName}" with numeric suffix must end with 'r' and use 'rem' unit (found: ${value})`,
});

export default stylelint.createPlugin(
  ruleName,
  (primaryOption, secondaryOption, context) => {
    return (root, result) => {
      root.walkDecls((decl) => {
        // Only check custom properties (CSS variables)
        if (!decl.prop.startsWith('--')) return;
        // Match variables with numeric suffix: --foo-20, --bar-2.123, etc.
        const match = decl.prop.match(/-(\d+(-\d+)?)(r)?$/);
        if (match) {
          if (match[3] === undefined) {
            stylelint.utils.report({
              message: messages.expected(decl.prop, decl.value),
              node: decl,
              result,
              ruleName,
            });
          }

          if (!/rem\b/.test(decl.value)) {
            stylelint.utils.report({
              message: messages.expected(decl.prop, decl.value),
              node: decl,
              result,
              ruleName,
            });
          }
        }
      });
    };
  },
);

export { messages, ruleName };
