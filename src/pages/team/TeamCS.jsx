import TeamPage from '../../components/TeamPage'

// ─── TODO: Add your department members below ─────────────────────────────────
// Each member: { name, role, photo (optional), linkedin (optional) }

const members = [
  // { name: 'Full Name', role: 'Role / Position', photo: '/img/member_photos/photo.jpg', linkedin: 'https://linkedin.com/in/...' },
]

export default function TeamCS() {
  return (
    <TeamPage
      deptName="Computer Science"
      logo="/img/mars_logos/8.png"
      description="The CS department focusing on software, AI, and systems."
      members={members}
    />
  )
}
