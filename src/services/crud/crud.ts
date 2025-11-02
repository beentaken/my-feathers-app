// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'

import {
  crudDataValidator,
  crudPatchValidator,
  crudQueryValidator,
  crudResolver,
  crudExternalResolver,
  crudDataResolver,
  crudPatchResolver,
  crudQueryResolver
} from './crud.schema'

import type { Application } from '../../declarations'
import { CrudService, getOptions } from './crud.class'
import { crudPath, crudMethods } from './crud.shared'

export * from './crud.class'
export * from './crud.schema'

// A configure function that registers the service and its hooks via `app.configure`
export const crud = (app: Application) => {
  // Register our service on the Feathers application
  app.use(crudPath, new CrudService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: crudMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(crudPath).hooks({
    around: {
      all: [
        authenticate('jwt'),
        schemaHooks.resolveExternal(crudExternalResolver),
        schemaHooks.resolveResult(crudResolver)
      ]
    },
    before: {
      all: [schemaHooks.validateQuery(crudQueryValidator), schemaHooks.resolveQuery(crudQueryResolver)],
      find: [],
      get: [],
      create: [schemaHooks.validateData(crudDataValidator), schemaHooks.resolveData(crudDataResolver)],
      patch: [schemaHooks.validateData(crudPatchValidator), schemaHooks.resolveData(crudPatchResolver)],
      remove: []
    },
    after: {
      all: []
    },
    error: {
      all: []
    }
  })
}

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    [crudPath]: CrudService
  }
}
