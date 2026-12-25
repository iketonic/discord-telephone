import { registerHooks } from 'node:module';
import { pathToFileURL } from 'node:url';

registerHooks({
  resolve(specifier, context, nextResolve) {
    // Convert raw Windows drive paths like "D:\..." into "file:///D:/..."
    if (/^[a-zA-Z]:[\\/]/.test(specifier)) {
      return nextResolve(pathToFileURL(specifier).href, context);
    }
    return nextResolve(specifier, context);
  },
});
