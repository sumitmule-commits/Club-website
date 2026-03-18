import TeamPage from '../../components/TeamPage'

// ─── TODO: Add your department members below ─────────────────────────────────
// Each member: { name, role, photo (optional), linkedin (optional) }

const members = [
  // { name: 'Full Name', role: 'Role / Position', photo: '/img/member_photos/photo.jpg', linkedin: 'https://linkedin.com/in/...' },
]

export default function Alumni() {
  return (
    <TeamPage
      deptName="Alumni"
      logo="/img/mars-logo.png"
      description="Our proud alumni who've shaped MARS over the years."
      members={members}
    />
  )
}
