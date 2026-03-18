import TeamPage from '../../components/TeamPage'

// ─── TODO: Add your department members below ─────────────────────────────────
// Each member: { name, role, photo (optional), linkedin (optional) }

const members = [
  // { name: 'Full Name', role: 'Role / Position', photo: '/img/member_photos/photo.jpg', linkedin: 'https://linkedin.com/in/...' },
]

export default function TeamMechanical() {
  return (
    <TeamPage
      deptName="Mechanical"
      logo="/img/mars_logos/1.png"
      description="The Mechanical department building physical systems and prototypes."
      members={members}
    />
  )
}
