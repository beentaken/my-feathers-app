// For more information about this file see https://dove.feathersjs.com/guides/cli/service.class.html#database-services
import type { Params } from '@feathersjs/feathers'
import { MongoDBService } from '@feathersjs/mongodb'
import type { MongoDBAdapterParams, MongoDBAdapterOptions } from '@feathersjs/mongodb'

import type { Application } from '../../declarations'
import type { Crud, CrudData, CrudPatch, CrudQuery } from './crud.schema'

export type { Crud, CrudData, CrudPatch, CrudQuery }

export interface CrudParams extends MongoDBAdapterParams<CrudQuery> {}

// By default calls the standard MongoDB adapter service methods but can be customized with your own functionality.
export class CrudService<ServiceParams extends Params = CrudParams> extends MongoDBService<
  Crud,
  CrudData,
  CrudParams,
  CrudPatch
> {}

export const getOptions = (app: Application): MongoDBAdapterOptions => {
  return {
    paginate: app.get('paginate'),
    Model: app.get('mongodbClient').then(db => db.collection('crud'))
  }
}
