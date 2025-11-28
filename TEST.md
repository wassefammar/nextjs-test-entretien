# Cas d’utilisation

En tant que Directeur de Programme Immobilier, je veux créer une Opération qui sera vendu par lot.

### *Description*

Sur la page “Mes opérations”, je souhaite pouvoir créer un opération avec les informations suivantes :

- Un nom commerciale ;
- Un identifiant de société à laquelle est rattachée cette opération ;
- Une date de livraison ;
- Une adresse ;
- Un nombre de lots disponible (X).
- Surface totale habitable
- Cout de l’opération estimé

Si mon Opération est correctement sauvegardée, je reçois un message “Nouvelle opération enregistrée” et celle-ci est affichée dans la liste des opérations.

Si une erreur survient, je reçois un message indiquant le problème.

# Règles

- L’identifiant de la société rattachée doit correspondre à une société immatriculée ;
- Le nom commerciale de l’opération ne doit pas dépasser 24 caractères ;
- Le nom commercial de l'opération doit être unique parmi toutes les opérations dont la date de livraison se situe dans un intervalle de 10 ans avant ou après la date de livraison de l'opération ;
- Une nouvelle opération contient 0 lots réservés et X lots disponibles.

# Critères d’acceptation

- Lorsque je créé une Opération, elle lui reste X lots disponibles et 0 lots réservés ;
- Lorsque je crée une opération avec un nom dépassant 24 caractères, je reçois le message “Le nom d’une opération ne doit pas dépasser 24 caractères” ;
- Lorsque je crée une opération dont le nom commerciale est déjà utilisé par une autre opération dont la date de livraison est +/- 10 ans par rapport à la date de création, je reçois le message “Une opération portant le même nom existe déjà” ;
- Lorsque je crée une opération rattachée à une société qui n’existe pas, je reçois le message “La société rattachée n’existe pas”.

# Critères d’évaluation

- Respect des principes SOLID
- Testabilité
- Lisibilité du code