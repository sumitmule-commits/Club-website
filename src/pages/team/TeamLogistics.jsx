import TeamPage from '../../components/TeamPage'

// ─── TODO: Add your department members below ─────────────────────────────────
// Each member: { name, role, photo (optional), linkedin (optional) }

const members = [
  // { name: 'Full Name', role: 'Role / Position', photo: '/img/member_photos/photo.jpg', linkedin: 'https://linkedin.com/in/...' },
]

export default function TeamLogistics() {
  return (
    <TeamPage
      deptName="Logistics & Event Management"
      logo="/img/mars_logos/5.png"
      description="Coordinating events, logistics, and on-ground operations."
      members={members}
    />
  )
}
