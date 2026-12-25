# Contributing

Open an issue with a minimal input, expected result and actual result. Use invented examples and omit credentials or personal data. For language corrections, explain the reading and provide a source.

For code changes, create a branch in your fork, edit the sources, add a regression case in tools.test.cjs, then run npm ci, npm test and npm run build with Node.js 24+. Open index.html offline and check the three tabs at narrow and wide widths. Include the regenerated index.html in the pull request. Do not commit node_modules or private datasets.

Only contribute original material you can share under the MIT license.
