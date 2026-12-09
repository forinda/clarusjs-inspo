import clarusjs from '@clarusjs/eslint-plugin'

export default [
     ...tseslint.configs.recommendedTypeCheckedOnly.map((c) => ({ ...c, files: ['**/*.tscl'] })),
  ...clarusjs.configs.recommended,
  {
    files: ['**/*.tscl'],
    rules: { 'prefer-const': 'error', 'no-unused-vars': 'error' },
    // Optional: template rule levels, and your own rules.
    settings: { clarusjs: { lintRules: [noInlineStyle] } }, // see Writing a rule
  },
]