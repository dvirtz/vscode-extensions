import Module from 'node:module';
import * as path from 'node:path';

const extensions = path.resolve(__dirname, '../extensions');
const originalRequire = Module.prototype.require;
Module.prototype.require = function (this: Module, id: string) {
  if (id !== 'vscode') { return originalRequire.call(this, id); }
  const [extension] = path.relative(extensions, this.filename).split(path.sep);
  return originalRequire.call(this, path.join(extensions, extension, 'test/unit/mocks/vscode.ts'));
} as typeof originalRequire;
