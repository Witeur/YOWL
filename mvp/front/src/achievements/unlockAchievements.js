import { achievemenstState } from './achievemenstState'

export function unlockAchievement(id) {
  if (!achievementState.unlocked.includes(id)) {
    achievementState.unlocked.push(id)
    console.log('Unlocked:', id)
  }
}