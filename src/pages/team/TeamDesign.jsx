import TeamPage from '../../components/TeamPage'

// ─── TODO: Add your department members below ─────────────────────────────────
// Each member: { name, role, photo (optional), linkedin (optional) }

const members = [
  // { name: 'Full Name', role: 'Role / Position', photo: '/img/member_photos/photo.jpg', linkedin: 'https://linkedin.com/in/...' },
]

export default function TeamDesign() {
  return (
    <TeamPage
      deptName="Design & Curation"
      logo="/img/mars_logos/4.png"
      description="Creative minds handling visual identity, branding, and content."
      members={members}
    />
  )
}
