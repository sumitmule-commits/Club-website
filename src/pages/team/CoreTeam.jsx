import TeamPage from '../../components/TeamPage'

// ─── TODO: Add your department members below ─────────────────────────────────
// Each member: { name, role, photo (optional), linkedin (optional) }

const members = [
  // { name: 'Full Name', role: 'Role / Position', photo: '/img/member_photos/photo.jpg', linkedin: 'https://linkedin.com/in/...' },
]

export default function CoreTeam() {
  return (
    <TeamPage
      deptName="Core Team 2023"
      logo="/img/mars-logo.png"
      description="The leadership team driving MARS forward in 2023."
      members={members}
    />
  )
}
