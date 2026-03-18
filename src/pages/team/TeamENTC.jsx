import TeamPage from '../../components/TeamPage'

// ─── TODO: Add your department members below ─────────────────────────────────
// Each member: { name, role, photo (optional), linkedin (optional) }

const members = [
  // { name: 'Full Name', role: 'Role / Position', photo: '/img/member_photos/photo.jpg', linkedin: 'https://linkedin.com/in/...' },
]

export default function TeamENTC() {
  return (
    <TeamPage
      deptName="Electronics & Telecom"
      logo="/img/mars_logos/7.png"
      description="The E&TC department working on embedded systems and communication."
      members={members}
    />
  )
}
