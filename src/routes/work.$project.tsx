import { createFileRoute, notFound } from '@tanstack/react-router'
import CaseStudy from '../components/work/CaseStudy'
import ContactDialog from '../components/ContactDialog'
import SiteNav from '../components/SiteNav'
import ThemeToggle from '../components/ThemeToggle'
import { getProject } from '../work/projects'

export const Route = createFileRoute('/work/$project')({
  loader: ({ params }) => {
    const project = getProject(params.project)
    if (!project) throw notFound()
    return project
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? 'Work'} | GlitchNobody` }] }),
  component: Page,
})

function Page() {
  const project = Route.useLoaderData()
  return (
    <main>
      <ThemeToggle />
      <SiteNav />
      <CaseStudy project={project} />
      <ContactDialog />
    </main>
  )
}
