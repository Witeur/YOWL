#!/bin/bash

# Vérification du nombre d'arguments
if [ "$#" -ne 4 ]; then
    echo "Usage: $0 <branche_actuelle> <message_commit> <branche_destination> <branche_a_merger>"
    exit 1
fi

BRANCHE_ACTUELLE=$1
MESSAGE_COMMIT=$2
BRANCHE_DESTINATION=$3
BRANCHE_A_MERGER=$4

# Étape 1 : Commit et push sur la branche actuelle
echo "Étape 1 : Commit et push sur la branche $BRANCHE_ACTUELLE"
git add .
git commit -m "$MESSAGE_COMMIT"
git push origin "$BRANCHE_ACTUELLE"


# Étape 2 : Checkout vers la branche de destination
echo "Étape 2 : Checkout vers $BRANCHE_DESTINATION"
git checkout "$BRANCHE_DESTINATION"

# Étape 3 : Fetch pour récupérer les dernières infos
echo "Étape 3 : Fetch des dernières modifications"
git fetch origin

# Étape 4 : Pull pour récupérer les dernières modifications
echo "Étape 4 : Pull des dernières modifications"
git pull origin "$BRANCHE_DESTINATION"

# Étape 5 : Merge de la branche spécifiée
echo "Étape 5 : Merge de la branche $BRANCHE_A_MERGER"
git merge "$BRANCHE_A_MERGER"

# Étape 6 : Retour sur la branche actuelle
echo "Étape 6 : Retour sur la branche $BRANCHE_ACTUELLE"
git checkout "$BRANCHE_ACTUELLE"

echo "Toutes les étapes sont terminées. Veuillez accepter la pull request manuellement sur GitHub."
