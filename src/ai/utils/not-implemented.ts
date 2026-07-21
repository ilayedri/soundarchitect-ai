export function notImplemented(methodName: string): never {
  throw new Error(`${methodName} is not implemented yet. Connect an AI provider in a future integration stage.`);
}
