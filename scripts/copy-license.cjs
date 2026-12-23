const { copyFileSync } = require('node:fs');
const path = require('node:path');

copyFileSync(path.join(__dirname, '..', 'LICENSE.txt'), path.join(process.cwd(), 'LICENSE.txt'));
