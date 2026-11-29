import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,ts,mts,tsx}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  skipFormatting,


  // Qualitäts-Gate (Schritt 4, Aufgabe B)
  // steht am Ende weil pluginOxlint vorher u. a. no-unused-vars deaktiviert.
  {
    name: 'app/quality-gate',
    files: ['**/*.{vue,ts,mts,tsx}'],
    rules: {
      // 1) Gegen any / fehlende Typen
      '@typescript-eslint/no-explicit-any': 'error',

      // 2) Gegen typische AI-Code-Smells
      'no-unused-vars': 'off', // Basisregel versteht TS-Typen nicht → Fehlalarme
      '@typescript-eslint/no-unused-vars': 'error',

      'no-magic-numbers': 'off', // gleiche Begründung
      '@typescript-eslint/no-magic-numbers': [
        'error',
        {
          ignore: [0, 1, -1],
          ignoreArrayIndexes: true,
          ignoreEnums: true,
          ignoreNumericLiteralTypes: true,
          ignoreReadonlyClassProperties: true,
          ignoreTypeIndexes: true,
        },
      ],
    },
  },
)
