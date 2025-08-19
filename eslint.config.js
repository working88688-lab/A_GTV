import antfu from '@antfu/eslint-config'

export default antfu({
  type: 'app',

  stylistic: {
    indent: 2,
    quotes: 'single',
  },

  typescript: true,
  vue: true,

  rules: {
    'no-console': 'off',
    'prefer-promise-reject-errors': 'off',
    'unused-imports/no-unused-vars': 'off',
    '@typescript-eslint/ban-ts-comment': 'off',
    'n/prefer-global/process': 'off',
    'vue/valid-v-for': 'off',
    'vue/no-unused-refs': 'off',
    'no-restricted-globals': 'off',
    'vue/no-parsing-error': ['error', { 'x-invalid-namespace': false }],
    'vue/max-attributes-per-line': ['error', {
      singleline: {
        max: 3,
      },
      multiline: {
        max: 1,
      },
    }],

  },
})
