export async function unlockAchievement(id, token) {
  const response = await fetch('http://localhost:3000/achievement/unlock', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ achievement_id: id })
  })

  return await response.json()
}

export async function getUserAchievements(token) {
  const response = await fetch('http://localhost:3000/achievement/display', {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })

  return await response.json()
}
