import { JsonLd } from '@/components/JsonLd'
import { createPageSchema } from '@/lib/metadata'
import { personSchemaId, siteTitle, shortSiteDescription } from '@/lib/site'
import { HomeContent } from '@/components/HomeContent'

export default function Home(): React.ReactElement {
    return (
        <>
            <JsonLd
                id="home-page-schema"
                data={createPageSchema({
                    title: siteTitle,
                    description: shortSiteDescription,
                    path: '/',
                    type: 'ProfilePage',
                    mainEntity: {
                        '@id': personSchemaId,
                    },
                })}
            />
            <HomeContent />
        </>
    )
}
