// For more information about this file see https://dove.feathersjs.com/guides/cli/hook.html
import type { HookContext } from '../declarations'

export const crud = async (context: HookContext) => {
  console.log(`Running hook crud on ${context.path}.${context.method}`)
}
