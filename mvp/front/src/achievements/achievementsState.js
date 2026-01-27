import { unlockAchievement, getUserAchievements } from '../services/achievementService'

export const achievementsState = {
  unlocked: [],

  async loadFromBackend(token) {
    const data = await getUserAchievements(token)
    this.unlocked = data.achievementsIds
  },

  async unlock(id, token) {
    if (!this.unlocked.includes(id)) {
      this.unlocked.push(id)             
      await unlockAchievement(id, token)
    }
  }
}
