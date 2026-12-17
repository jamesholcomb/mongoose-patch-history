import eslint from '@eslint/js'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import { importX } from 'eslint-plugin-import-x'
import globals from 'globals'

export default [
  eslint.configs.recommended,
  ...tsPlugin.configs['flat/recommended'],
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: {
        project: './tsconfig.json'
      },
      globals: globals.node
    },
    rules: {
      curly: 'error',
      '@typescript-eslint/no-explicit-any': 'off'
    }
  },
  {
    files: ['test/**/*.ts'],
    languageOptions: {
      globals: globals.mocha
    }
  }
]
