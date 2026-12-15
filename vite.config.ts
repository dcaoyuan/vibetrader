import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import macros from 'unplugin-parcel-macros';

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        macros.vite(), // Must be first!
        react()
    ],

    base: '/',

    build: {
        target: ['es2022'],
        // Lightning CSS produces a much smaller CSS bundle than the default minifier.
        cssMinify: 'lightningcss',
        sourcemap: true,
        minify: true, // TODO, transpile 'minified' indicator code correctly.
        rolldownOptions: {
            output: {
                // Bundle all S2 and style-macro generated CSS into a single bundle instead of code splitting.
                // Because atomic CSS has so much overlap between components, loading all CSS up front results in
                // smaller bundles instead of producing duplication between pages.
                codeSplitting: {
                    groups: [
                        {
                            name: 's2-styles',
                            test: /macro-(.*)\.css$|@react-spectrum\/s2\/.*\.css$/,
                        },
                    ],
                },
            }
        }
    },
})
