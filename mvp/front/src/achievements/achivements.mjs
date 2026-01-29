export async function fetchMissions() {
  try {
    const response = await fetch('http://localhost:4242/config/display');
    console.log(response)
    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des missions');
    }
    const missions = await response.json();
    console.log(missions);
    return missions;
  } catch (error) {
    console.error('Erreur :', error);
  }
}
