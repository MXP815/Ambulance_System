import { defineConfig } from '@tarojs/cli'
import React from '@tarojs/plugin-platform-weapp'
import CSSModules from '@tarojs/plugin-css-modules'

export default defineConfig({
  plugins: [
    CSSModules {},
  ],
  projectName: 'ambulance-mini',
  date: '2024-6-12',
  designWidth: 375,
  deviceRatio: {
    '375': 1,
    '375 * 2': 2,
  },
  sourceRoot: 'src',
  outputRoot: 'dist',
  plugins: [],
  defineConstants: {},
  copy: {
    patterns: [],
    options: {},
  },
  framework: 'react',
  mini: {
    compile: {
      include: [],
    },
  },
  h5: {
    port: 3001,
    router: {
      mode: 'hash',
    },
  },
})
