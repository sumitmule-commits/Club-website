import TeamPage from '../../components/TeamPage'

// ─── TODO: Add your department members below ─────────────────────────────────
// Each member: { name, role, photo (optional), linkedin (optional) }

const members = [
  // { name: 'Full Name', role: 'Role / Position', photo: '/img/member_photos/photo.jpg', linkedin: 'https://linkedin.com/in/...' },
]

export default function TeamFinances() {
  return (
    <TeamPage
      deptName="Finance & Legalities"
      logo="/img/mars_logos/2.png"
      description="Managing club finances, sponsorships, and legal matters."
      members={members}
    />
  )
}
