import { mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const packageName = 'taichi-dsh-media'

await mkdir(join(root, 'lib'), { recursive: true })
await mkdir(join(root, 'dsh'), { recursive: true })

await esbuild.build({
  absWorkingDir: root,
  entryPoints: ['dsh/index.ts'],
  outfile: 'dsh/index.js',
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  packages: 'external',
  plugins: [
    {
      name: 'bundle-any-reader-core',
      setup(build) {
        // Ship the local fork inside the plugin. The npm copy of
        // @any-reader/core depends on puppeteer, which the host then installs.
        build.onResolve({ filter: /^@any-reader\/core$/ }, () => ({
          path: join(root, 'packages/any-reader-core/dist/index.mjs')
        }))
      }
    }
  ],
  loader: { '.md': 'text' },
  logLevel: 'info'
})

await esbuild.build({
  absWorkingDir: root,
  entryPoints: ['src/client/index.tsx'],
  outfile: 'lib/client.js',
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  tsconfigRaw: {
    compilerOptions: {
      jsx: 'react',
      jsxFactory: 'React.createElement',
      jsxFragmentFactory: 'React.Fragment'
    }
  },
  external: [
    'react',
    'react-dom',
    '@deepseek-ai/dsh-client-ui-primitives'
  ],
  logLevel: 'info',
  banner: {
    js: `window.__ModuleLoader__.load({ id: ${JSON.stringify(packageName)}, factory: (require) => {\nvar module = { exports: {} }; var exports = module.exports;`
  },
  footer: {
    js: 'return module.exports;\n}});'
  }
})

console.log('Built dsh/index.js and lib/client.js')
