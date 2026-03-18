import TeamPage from '../../components/TeamPage'

// ─── TODO: Add your department members below ─────────────────────────────────
// Each member: { name, role, photo (optional), linkedin (optional) }

const members = [
  // { name: 'Full Name', role: 'Role / Position', photo: '/img/member_photos/photo.jpg', linkedin: 'https://linkedin.com/in/...' },
]

export default function TeamElectrical() {
  return (
    <TeamPage
      deptName="Electrical"
      logo="/img/mars_logos/6.png"
      description="The Electrical department handling power systems and circuits."
      members={members}
    />
  )
}
