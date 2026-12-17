import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { isIndexableDeployment } from '@/lib/indexing'
import { buildRobots } from '@/lib/robots-policy'

export default function robots(): MetadataRoute.Robots {
  return buildRobots(SITE.url, isIndexableDeployment())
}
