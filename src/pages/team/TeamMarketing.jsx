import TeamPage from '../../components/TeamPage'

// ─── TODO: Add your department members below ─────────────────────────────────
// Each member: { name, role, photo (optional), linkedin (optional) }

const members = [
  // { name: 'Full Name', role: 'Role / Position', photo: '/img/member_photos/photo.jpg', linkedin: 'https://linkedin.com/in/...' },
]

export default function TeamMarketing() {
  return (
    <TeamPage
      deptName="Marketing & Public Relations"
      logo="/img/mars_logos/3.png"
      description="Growing MARS's reach through outreach and social media."
      members={members}
    />
  )
}
