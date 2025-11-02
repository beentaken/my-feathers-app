// For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve, getValidator, querySyntax } from '@feathersjs/schema'
import { ObjectIdSchema } from '@feathersjs/schema'
import type { FromSchema } from '@feathersjs/schema'

import type { HookContext } from '../../declarations'
import { dataValidator, queryValidator } from '../../validators'
import type { CrudService } from './crud.class'

// Main data model schema
export const crudSchema = {
  $id: 'Crud',
  type: 'object',
  additionalProperties: false,
  required: ['_id', 'text'],
  properties: {
    _id: ObjectIdSchema(),

    text: { type: 'string' }
  }
} as const
export type Crud = FromSchema<typeof crudSchema>
export const crudValidator = getValidator(crudSchema, dataValidator)
export const crudResolver = resolve<Crud, HookContext<CrudService>>({})

export const crudExternalResolver = resolve<Crud, HookContext<CrudService>>({})

// Schema for creating new data
export const crudDataSchema = {
  $id: 'CrudData',
  type: 'object',
  additionalProperties: false,
  required: ['text'],
  properties: {
    ...crudSchema.properties
  }
} as const
export type CrudData = FromSchema<typeof crudDataSchema>
export const crudDataValidator = getValidator(crudDataSchema, dataValidator)
export const crudDataResolver = resolve<CrudData, HookContext<CrudService>>({})

// Schema for updating existing data
export const crudPatchSchema = {
  $id: 'CrudPatch',
  type: 'object',
  additionalProperties: false,
  required: [],
  properties: {
    ...crudSchema.properties
  }
} as const
export type CrudPatch = FromSchema<typeof crudPatchSchema>
export const crudPatchValidator = getValidator(crudPatchSchema, dataValidator)
export const crudPatchResolver = resolve<CrudPatch, HookContext<CrudService>>({})

// Schema for allowed query properties
export const crudQuerySchema = {
  $id: 'CrudQuery',
  type: 'object',
  additionalProperties: false,
  properties: {
    ...querySyntax(crudSchema.properties)
  }
} as const
export type CrudQuery = FromSchema<typeof crudQuerySchema>
export const crudQueryValidator = getValidator(crudQuerySchema, queryValidator)
export const crudQueryResolver = resolve<CrudQuery, HookContext<CrudService>>({})
