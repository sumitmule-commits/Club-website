import ProjectPage from '../../components/ProjectPage'

// ─── TODO: Fill in your project details below ────────────────────────────────
export default function BlockBasket() {
  return (
    <ProjectPage
      title="BlockBasket"
      tagline="Fill in a short tagline here."
      tags={['Blockchain', 'Web3']}
      image="/img/projects/blockbasket.jpg"
      description="Fill in the full project description here. Explain what the project does, the problem it solves, and the technology stack used."
      features={[
        { title: 'Feature 1', desc: 'Describe this feature.' },
        { title: 'Feature 2', desc: 'Describe this feature.' },
        { title: 'Feature 3', desc: 'Describe this feature.' },
        { title: 'Feature 4', desc: 'Describe this feature.' },
      ]}
      team={['Member Name', 'Member Name']}
      links={[
        { label: 'GitHub', href: 'https://github.com/' },
      ]}
    />
  )
}
