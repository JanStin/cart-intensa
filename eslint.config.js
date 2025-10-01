import pluginJs from '@eslint/js';
import eslintPluginPrettier from 'eslint-plugin-prettier/recommended';
import pluginVue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default [
  {
    files: ['app/**/*.{js,ts,vue}'],
    ignores: [
      '**/*',
      '!app/',
      '!app/**/*.{js,ts,vue}'
    ]
  },
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node }
    }
  },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    files: ['app/**/*.vue'],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: 'latest'
      }
    }
  },
  eslintPluginPrettier,
  {
    rules: {
      'vue/multi-word-component-names': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      'prettier/prettier': ['warn', {
        singleQuote: true,
        semi: true,
        tabWidth: 2,
        trailingComma: 'none'
      }]
    }
  }
];
