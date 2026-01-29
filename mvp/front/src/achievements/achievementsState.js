export const achievementsState = {
  unlocked: []
}

async function getUserAchievements() {
  const token = localStorage.getItem('token')

  const res = await fetch(`${API_URL}/display`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })

  const data = await res.json()
  return data.missions
}

export async function loadAchievements() {
  achievementsState.unlocked = await getUserAchievements()
}
