// For more information about this file see https://dove.feathersjs.com/guides/cli/service.shared.html
import type { Params } from '@feathersjs/feathers'
import type { ClientApplication } from '../../client'
import type { Crud, CrudData, CrudPatch, CrudQuery, CrudService } from './crud.class'

export type { Crud, CrudData, CrudPatch, CrudQuery }

export type CrudClientService = Pick<CrudService<Params<CrudQuery>>, (typeof crudMethods)[number]>

export const crudPath = 'crud'

export const crudMethods: Array<keyof CrudService> = ['find', 'get', 'create', 'patch', 'remove']

export const crudClient = (client: ClientApplication) => {
  const connection = client.get('connection')

  client.use(crudPath, connection.service(crudPath), {
    methods: crudMethods
  })
}

// Add this service to the client service type index
declare module '../../client' {
  interface ServiceTypes {
    [crudPath]: CrudClientService
  }
}
