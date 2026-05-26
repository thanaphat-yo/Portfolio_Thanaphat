import { type SchemaTypeDefinition } from 'sanity'

import { projectType } from './projectType'
import { experienceType } from './experienceType'
import { skillType } from './skillType'
import { certificationType } from './certificationType'
import { workshopType } from './workshopType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [projectType, experienceType, skillType, certificationType, workshopType],
}
