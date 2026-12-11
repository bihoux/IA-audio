# Narration vocale – Cours d’Intelligence Artificielle M1

**City University · Année universitaire 2026–2027**

> Version Markdown préparée pour la lecture par une intelligence artificielle vocale. Le contenu pédagogique est conservé ; la mise en forme facilite le repérage des chapitres et des transitions.

## Consignes de lecture

- Lire en français avec une voix naturelle, claire, chaleureuse et posée.
- Respecter les paragraphes et les transitions ; ne pas lire les titres Markdown, les marqueurs de mise en forme ni les consignes techniques.
- Prononcer les sigles et les termes anglais de façon intelligible. À la première occurrence, privilégier une prononciation claire plutôt qu'une lecture précipitée.
- Marquer une courte pause entre les idées, une pause plus longue entre les sections et une pause nette entre les chapitres.
- Ne pas résumer, supprimer, ajouter ou reformuler le contenu scientifique.

---

**Réglage vocal conseillé dans le document source :** voix française posée, débit un peu lent, une piste audio par chapitre.


## Avant-propos du manuel

**Ce manuel est conçu pour des étudiants en Master de City University.** Sa philosophie : comprendre avant de calculer. Chaque concept est d’abord introduit par une intuition, une analogie ou une image mentale, puis illustré par un exemple concret, et seulement ensuite, si nécessaire, formalisé mathématiquement.

Pour chaque notion importante, le manuel propose une lecture en couches successives : pourquoi, intuition profonde, fondements mathématiques, fonctionnement interne, avantages et limites, comparaison, cas réels, erreurs fréquentes, bonnes pratiques, et enfin recherche. Un étudiant pressé peut lire uniquement l’intuition et les encadrés ; un étudiant qui vise l’excellence lira aussi les mathématiques et les sections de recherche. Chaque chapitre se termine par une synthèse : résumé, carte mentale, pièges, questions de réflexion, exercices progressifs de niveau débutant, intermédiaire et avancé, mini étude de cas et références.

Une phrase pour les mathématiques : une formule n’est qu’une phrase écrite dans une langue très compacte. Avant chaque formule, le manuel donne la phrase en français ; après, il explique pourquoi elle a cette forme. Si une formule vous résiste, relisez la phrase : elle contient toute l’idée.

**Le cours suit trois grandes vagues.** Les fondations, chapitres un à quatre : contexte, mathématiques intuitives, Python, données. Le cœur du Machine Learning, chapitres cinq à huit : supervisé, non supervisé, évaluation, Deep Learning. L’IA moderne et la production, chapitres neuf à dix-sept : grands modèles de langage, prompts, agents, RAG, réglage fin, MLOps, éthique, projets.


## Partie I – Les fondations


---

# Chapitre 1 – Fondements de l’intelligence artificielle

**Objectifs : situer l’IA dans son contexte historique et scientifique ; distinguer IA, Machine Learning, Deep Learning et IA générative ; comprendre les grandes familles d’apprentissage ; maîtriser le vocabulaire ; formaliser l’apprentissage comme un problème d’optimisation et de généralisation. Aucun prérequis technique : savoir lire une fonction et une moyenne suffit.**

L’intelligence artificielle désigne l’ensemble des techniques permettant à une machine d’accomplir des tâches qui, chez l’humain, semblent nécessiter de l’intelligence : reconnaître un visage, traduire un texte, jouer aux échecs, conduire une voiture, discuter. Les trois termes IA, Machine Learning et Deep Learning sont souvent employés comme des synonymes alors qu’ils désignent des concepts emboîtés : le Deep Learning est une sous-catégorie du Machine Learning, lui-même inclus dans l’intelligence artificielle.

Pourquoi l’IA moderne est-elle née ? Pendant des siècles, automatiser une tâche signifiait écrire la règle : une recette, un algorithme, un programme. Cela fonctionne quand la règle est connue et courte, comme trier une liste ou calculer un salaire. Cela échoue quand la règle est trop longue à écrire ou inconnue : personne ne sait écrire, ligne par ligne, la règle qui distingue un chat d’un chien sur une photo. Si l’on ne sait pas écrire la règle, on peut peut-être l’apprendre à partir d’exemples. L’image du manuel : le programmeur classique donne au cuisinier une recette détaillée ; le Machine Learning lui montre mille plats réussis et mille plats ratés, puis le laisse découvrir lui-même la recette. Le cuisinier n’explique pas toujours ce qu’il a appris, mais il cuisine bien.

**Deux grandes traditions coexistent.** L’IA symbolique, des années mille neuf cent cinquante aux années mille neuf cent quatre-vingt-dix : l’intelligence est une manipulation de symboles et de règles logiques, par exemple : si fièvre et toux, alors grippe. Elle est transparente, mais fragile et coûteuse à maintenir. L’IA connexionniste, ou statistique, dominante depuis deux mille douze : l’intelligence émerge de l’ajustement de millions de paramètres numériques à partir de données. Elle est puissante, mais moins interprétable. Les systèmes récents, agents, RAG, IA neuro-symbolique, cherchent à combiner les deux.

**La formalisation mathématique tient en quelques phrases.** Apprendre consiste à chercher une fonction, le modèle, règlée par des paramètres, qui transforme une entrée en une prédiction. On mesure l’erreur avec une fonction de perte, et on choisit les paramètres qui minimisent l’erreur moyenne sur les données d’entraînement : c’est le risque empirique. Mais ce qui compte vraiment, c’est l’erreur sur des données jamais vues, le risque réel. Toute la difficulté du Machine Learning tient dans l’écart entre ces deux quantités : minimiser l’erreur sur ce qu’on a vu ne garantit pas de bien faire sur ce qu’on n’a pas vu. C’est le problème de la généralisation, fil rouge du cours. À retenir : apprendre, c’est optimiser, puis généraliser.

Les limites de l’IA actuelle : elle reste étroite, un modèle excellent pour lire des radiographies ne sait rien faire d’autre. Elle dépend de données massives, coûte cher en énergie, et ne comprend pas le monde au sens humain : elle repère des régularités statistiques, parfois trompèuses, comme des corrélations parasites.

**L’histoire en onze repères.** Mille neuf cent quarante-trois : le neurone de McCulloch et Pitts, un neurone modélisé par une fonction logique. Mille neuf cent cinquante : le test de Turing, peut-on distinguer une machine d’un humain à l’écrit ? Mille neuf cent cinquante-six : la conférence de Dartmouth, naissance officielle du terme intelligence artificielle. Mille neuf cent cinquante-huit : le perceptron de Rosenblatt, première machine qui apprend ses poids. Mille neuf cent soixante-neuf : Minsky et Papert montrent que le perceptron simple ne résout pas le problème du OU exclusif, d’où un recul de l’approche connexionniste puis le premier hiver de l’IA dans les années soixante-dix. Les années soixante-dix et quatre-vingt : les systèmes experts, des règles écrites par des humains. Mille neuf cent quatre-vingt-six : la rétropropagation, on sait entraîner des réseaux multicouches. Les années quatre-vingt-dix et deux mille : statistiques et Machine Learning, avec les machines à vecteurs de support et les forêts. Mille neuf cent quatre-vingt-dix-sept : Deep Blue bat Kasparov par calcul brut aux échecs, et naissent les LSTM, une mémoire longue pour les séquences. Deux mille douze : AlexNet et ImageNet, le Deep Learning s’impose en vision. Deux mille seize : AlphaGo, apprentissage par renforcement et réseaux profonds battent le champion de Go. Deux mille dix-sept : l’article Attention is all you need, naissance du Transformer. Deux mille vingt à deux mille vingt-deux : GPT-3 et ChatGPT, l’IA générative devient grand public. Deux mille vingt-trois à deux mille vingt-six : modèles multimodaux et agents, qui voient, entendent, agissent, raisonnent.

Pourquoi l’explosion de deux mille douze ? Trois ingrédients arrivent en même temps. Les données : Internet et les smartphones produisent des milliards d’images et de textes, ImageNet contient quatorze millions d’images annotées. Le calcul : les cartes graphiques, conçues pour les jeux vidéo, sont idéales pour multiplier des matrices, l’opération centrale des réseaux de neurones. Les algorithmes : ReLU, dropout, meilleures initialisations, puis Transformers rendent stable l’entraînement de réseaux profonds. Une question de recherche : les lois d’échelle. Kaplan et ses collègues en deux mille vingt, puis Hoffmann et ses collègues en deux mille vingt-deux, avec le modèle Chinchilla, ont montré que la performance des modèles de langage suit des lois de puissance en fonction de la taille du modèle, des données et du calcul. Question ouverte : ces lois vont-elles se poursuivre, ou atteint-on un plafond lié à la quantité de texte humain disponible ?

**IA, ML, DL, IA générative : quatre termes à ne pas confondre.** L’IA : toute technique qui fait faire à une machine une tâche intelligente, un moteur d’échecs, un GPS. Le Machine Learning : l’IA apprend à partir d’exemples, un filtre anti-spam, les recommandations d’une plateforme vidéo. Le Deep Learning : des réseaux de neurones profonds, la reconnaissance faciale, les voitures autonomes. L’IA générative : un Deep Learning capable de créer du contenu, ChatGPT, Midjourney, MusicGen. La comparaison approfondie du manuel : la source du savoir est celle d’experts humains pour l’IA symbolique, de données plus des caractéristiques conçues pour le ML classique, de données brutes pour le Deep Learning, de données massives pour l’IA générative. Le volume de données va de aucun, à cent à un million d’exemples, puis cent mille à un milliard, puis cent milliards à dix mille milliards de tokens. L’interprétabilité passe d’excellente à bonne, faible, puis très faible, et le coût de calcul de faible à très élevé. Erreur fréquente : croire que IA générative est synonyme d’IA. Un scoring de crédit par régression logistique est de l’IA parfaitement pertinente, et souvent préférable à un grand modèle de langage quand la décision doit être expliquée à un client ou à un régulateur.

**Les trois familles d’apprentissage.** Le supervisé reçoit des données et les bonnes réponses et apprend à prédire l’étiquette : un diagnostic médical. Le non supervisé reçoit des données seules et révèle une structure cachée : une segmentation de clients. Le renforcement reçoit des actions et une récompense et apprend une stratégie optimale : AlphaGo, un robot. Formellement : en supervisé, on dispose de couples entrée et réponse, et l’on cherche une fonction qui s’en approche. En non supervisé, on dispose seulement des entrées et l’on cherche des groupes, une densité, ou une représentation compacte. En renforcement, un agent observe un état, choisit une action, reçoit une récompense ; il cherche une politique qui maximise la somme des récompenses futures, pondérées par un facteur d’actualisation compris entre zéro et un. Deux familles modernes : l’auto-supervisé, où le modèle fabrique ses propres étiquettes, mot suivant ou morceau d’image masqué, comme pour GPT, BERT, DINO ; c’est l’élève qui apprend une langue en cachant un mot sur deux dans un livre et en essayant de le deviner, le livre contient les réponses. Et le semi-supervisé, avec peu d’exemples étiquetés et beaucoup de non étiquetés, utile en imagerie médicale où l’annotation coûte cher.

**Des cas réels.** En santé : la détection de la rétinopathie diabétique sur des photos du fond d’œil, et le triage de radiographies thoraciques pour la tuberculose dans des zones qui manquent de radiologues, un enjeu majeur à Madagascar et en Afrique subsaharienne. En agriculture : l’identification des maladies du manioc ou du riz à partir de photos de smartphone, comme PlantVillage Nuru en Afrique de l’Est. En finance : la segmentation des utilisateurs de MVola, Orange Money ou Airtel Money, non supervisée, et la détection de fraude, supervisée. En énergie : le pilotage d’un micro-réseau solaire rural par renforcement. En cybersécurité : la détection d’intrusions par anomalies.

Le vocabulaire indispensable : une feature est une caractéristique mesurable, âge, pixel, mot. Un label est la réponse attendue. Le modèle est la fonction apprise. Un paramètre est un nombre que le modèle ajuste lui-même, un poids. Un hyperparamètre est un réglage choisi par l’humain avant l’entraînement, profondeur, learning rate. La fonction de perte mesure l’erreur. L’entraînement est la phase d’ajustement, l’inférence la phase de prédiction. L’overfitting, c’est mémoriser au lieu de généraliser ; l’underfitting, un modèle trop simple. Le biais est une erreur systématique due à des hypothèses trop fortes ; la variance, une sensibilité excessive aux données d’entraînement. Astuce : si c’est l’algorithme qui le trouve, c’est un paramètre ; si c’est vous qui le choisissez, c’est un hyperparamètre.

**Les exercices.** Le QCM débutant : le Deep Learning est une sous-famille du ML ; la régression prédit une valeur continue ; apprendre sans étiquettes, c’est le non supervisé ; le pré-entraînement d’un grand modèle de langage est principalement auto-supervisé. La question ouverte : pourquoi une IA très performante à l’entraînement échoue sur de nouvelles données ? C’est le surapprentissage : le modèle apprend le bruit et les particularités du jeu d’entraînement au lieu d’en extraire des règles générales ; mathématiquement, il minimise le risque empirique sans que le risque réel diminue. Les livrables : une justification en une phrase de chaque réponse, et une réponse structurée de dix lignes avec un exemple tiré de votre environnement.

Les pièges classiques : confondre IA et IA générative, juger un modèle sur ses données d’entraînement, croire qu’un modèle comprend au sens humain. Questions de réflexion : un système expert médical des années quatre-vingt est-il moins intelligent qu’un réseau de neurones, selon quels critères ? Pourquoi l’apprentissage par renforcement est-il plus difficile à appliquer en santé qu’aux jeux vidéo ? Quelles données locales manquent aujourd’hui pour entraîner des modèles adaptés à Madagascar et à l’Afrique ? Exercices progressifs : classer dix applications du quotidien selon la famille d’apprentissage ; écrire la fonction de perte quadratique pour un problème de prix de maisons ; expliquer pourquoi minimiser le risque empirique jusqu’à zéro peut augmenter le risque réel.

**Mini étude de cas : tri des messages d’un centre de santé.** Une ONG reçoit deux mille SMS par jour décrivant des symptômes en malagasy et en français. Quelle famille d’apprentissage pour repérer les messages urgents ? Quelles données annoter ? Quel coût associer à un message urgent non détecté ? Pour aller plus loin : Turing, mille neuf cent cinquante ; Rosenblatt, mille neuf cent cinquante-huit ; Rumelhart, Hinton et Williams, mille neuf cent quatre-vingt-six, dans Nature ; LeCun, Bengio et Hinton, deux mille quinze ; Kaplan, Hoffmann et Bommasani sur les lois d’échelle et les modèles de fondation ; les livres de Russell et Norvig, et de Mitchell.


---

# Chapitre 2 – Les mathématiques essentielles

**Objectifs : comprendre intuitivement un vecteur, une matrice, une dérivée ; savoir lire une formule sans la démontrer ; manipuler les probabilités élémentaires ; faire le lien avec le code Python ; maîtriser produit scalaire, normes, distances, gradient, règle de la chaîne, optimisation et vraisemblance. Prérequis : des notions de lycée sur les fonctions et les graphes.**

Pourquoi des maths en IA ? Un modèle ne voit ni chats, ni mots, ni clients : il ne voit que des nombres. L’algèbre linéaire décrit comment ranger et transformer ces nombres ; le calcul différentiel décrit comment les ajuster ; les probabilités décrivent l’incertitude. Trois outils, trois questions : où sont les données, dans quelle direction corriger, avec quelle confiance.

**Les vecteurs.** Un vecteur est une liste de nombres. En IA, chaque exemple, un client, une image, un mot, est représenté par un vecteur de caractéristiques. Pour qu’une machine compare deux clients, il faut les placer dans un même espace : deux clients proches ont des profils proches, et toute la notion de similarité en IA, recommandation, recherche sémantique, RAG, repose sur cette idée géométrique. Les opérations de base : l’addition, on met les flèches bout à bout ; la multiplication par un nombre, on allonge ou raccourcit la flèche ; le produit scalaire, somme des produits composante par composante, égal au produit des longueurs par le cosinus de l’angle. Il est grand si les vecteurs pointent dans la même direction, nul s’ils sont perpendiculaires, négatif s’ils s’opposent. C’est un score d’accord : si un vecteur décrit les goûts d’un spectateur, action, romance, humour, et un autre le profil d’un film, le produit scalaire mesure à quel point le film lui plaira. C’est le calcul des systèmes de recommandation et celui de l’attention des Transformers.

**Les normes et distances.** La norme euclidienne est la distance à vol d’oiseau, utilisée par les plus proches voisins, K-Means, Ridge. La norme de Manhattan est la distance en suivant les rues d’une ville quadrillée, utilisée par Lasso pour la parcimonie. La norme du maximum est le pire écart sur une coordonnée, utilisée pour les attaques adversariales. La distance est la norme de la différence. La similarité cosinus ne regarde que l’angle et reste entre moins un et un : pour comparer des textes, utilisez-la, car un long document et son résumé ont des vecteurs de longueurs différentes mais de même direction. Erreur fréquente : oublier les échelles. Si l’âge varie de zéro à cent et le revenu de zéro à cent mille, la distance est dominée par le revenu : toujours normaliser avant un algorithme fondé sur les distances. L’exemple du manuel : un vecteur trois, un et un vecteur un, deux. La somme donne quatre, trois. Le produit scalaire vaut trois fois un plus un fois deux, soit cinq. La distance est la racine de cinq, environ deux virgule vingt-quatre. Le cosinus vaut cinq divisé par racine de dix fois racine de cinq, environ zéro virgule sept, soit quarante-cinq degrés.

**Les matrices.** Une matrice est un tableau rectangulaire de nombres. Un jeu de données entier tient dans une matrice : une ligne par exemple, une colonne par caractéristique. Le tableau des clients A, B, C, avec âge, revenu en milliers d’euros et achats par an, est une matrice trois par trois. Mais une matrice n’est pas qu’un rangement : c’est une machine à transformer l’espace. Multiplier un vecteur par une matrice peut le tourner, l’étirer, le projeter. Une couche de réseau de neurones est une telle transformation, suivie d’une petite déformation non linéaire. Les fondements : une matrice a des lignes et des colonnes ; la transposée les échange ; le produit matriciel n’est possible que si le nombre de colonnes de la première égale le nombre de lignes de la seconde, et il n’est pas commutatif. L’inverse n’existe que pour une matrice carrée de déterminant non nul ; la solution exacte de la régression linéaire s’écrit avec l’inverse, mais on ne le calcule presque jamais explicitement, on résout un système linéaire, plus stable. Les valeurs et vecteurs propres : un vecteur propre n’est pas tourné, seulement étiré d’un facteur ; c’est le cœur de la PCA. La matrice de covariance décrit comment les caractéristiques varient ensemble. Le rang : une matrice de rang faible s’écrit comme produit de deux matrices fines, idée clé de LoRA. À retenir : lisez les dimensions avant la formule ; une grande partie des bugs en Deep Learning sont des erreurs de forme.

**Le produit matrice-vecteur est la brique du Deep Learning.** Un neurone calcule une somme pondérée de ses entrées plus un biais, puis applique une activation. Une couche de plusieurs neurones fait la même chose en parallèle ; pour un lot d’exemples empilés, c’est un seul produit de matrices. C’est pourquoi les GPU, spécialisés dans les produits de matrices, ont rendu possible le Deep Learning.

**La dérivée.** Elle indique la pente locale : monte-t-elle, descend-elle, à quelle vitesse ? Un réseau moderne a des milliards de paramètres, essayer toutes les combinaisons est impossible ; la dérivée donne, pour chaque paramètre, dans quel sens le bouger pour réduire l’erreur : une boussole locale. L’image du manuel : le randonneur dans le brouillard, qui sent la pente sous ses pieds et fait un petit pas vers le bas, c’est la descente de gradient, et la longueur du pas est le learning rate. Les fondements : les dérivées partielles mesurent la pente quand on ne bouge qu’un paramètre ; le gradient les rassemble, il pointe vers la plus forte montée, donc on avance dans la direction opposée, avec un pas égal au learning rate. La règle de la chaîne : la dérivée d’une fonction composée est le produit des dérivées ; c’est la formule qui rend possible la rétropropagation, puisqu’un réseau est une longue chaîne de fonctions composées. Exemple : la perte est le carré de l’écart entre la prédiction et la réponse ; sa dérivée vaut deux fois l’écart fois l’entrée ; si la prédiction est trop grande, le gradient est positif et la mise à jour diminue le poids : la formule sait corriger dans le bon sens.

**Convexité et pièges.** Une fonction convexe, en forme de bol, a un seul minimum : avec un pas adapté, la descente trouve l’optimum global, c’est le cas de la régression linéaire et logistique. Une fonction non convexe a plusieurs creux ; en grande dimension, les points selles semblent plus gênants que les minima locaux. Un pas trop grand donne des oscillations ou une divergence, un pas trop petit une convergence très lente. La descente stochastique estime le gradient sur un petit paquet d’exemples : bruitée mais bien moins chère, et ce bruit aide à sortir des mauvais creux. Les variantes, Momentum, RMSProp, Adam, sont vues au chapitre huit. Recherche : pourquoi la descente stochastique trouve-t-elle des solutions qui généralisent bien dans des réseaux qui ont plus de paramètres que d’exemples ? Les hypothèses, minima plats, biais implicite, double descente, restent partiellement démontrées.

**Les probabilités.** Une probabilité est un nombre entre zéro et un. Une distribution dit comment les valeurs se répartissent ; l’espérance est la moyenne pondérée par les probabilités ; Bayes met à jour sa croyance avec de nouvelles données. La probabilité conditionnelle est la probabilité de l’intersection divisée par celle de la condition. Le théorème de Bayes : la probabilité a posteriori égale la vraisemblance fois l’a priori, divisée par l’évidence. L’exemple chiffré : une maladie touche un pour cent de la population ; le test détecte quatre-vingt-dix-neuf pour cent des malades et se trompe chez cinq pour cent des sains. Si le test est positif, la probabilité d’être malade vaut zéro virgule quatre-vingt-dix-neuf fois zéro virgule zéro un, divisé par ce même terme plus zéro virgule zéro cinq fois zéro virgule quatre-vingt-dix-neuf : environ seize virgule sept pour cent. Contre-intuitif : la rareté de la maladie, l’a priori, domine. Ce raisonnement est essentiel pour la détection de fraude et les classes déséquilibrées.

**Les distributions à connaître.** Bernoulli, un oui ou non : la sortie d’un classifieur binaire. Catégorielle, un choix parmi plusieurs : la sortie softmax, le prochain token d’un grand modèle de langage. Normale : les mesures continues, le bruit, l’initialisation des poids. Poisson : un nombre d’événements, par exemple de transactions par heure.

**Statistiques et maximum de vraisemblance.** Pourquoi la perte quadratique, pourquoi l’entropie croisée ? Parce qu’elles découlent du maximum de vraisemblance : choisir les paramètres qui rendent les données observées les plus probables. Avec un bruit gaussien de variance constante, maximiser la vraisemblance revient à minimiser l’erreur quadratique. Avec une sortie de Bernoulli, cela revient à minimiser l’entropie croisée binaire. À retenir : les fonctions de perte ne sont pas arbitraires, elles traduisent une hypothèse probabiliste sur les données ; changer de perte, c’est changer d’hypothèse. La divergence de Kullback-Leibler mesure l’information perdue en utilisant une distribution au lieu d’une autre ; elle apparaît dans les auto-encodeurs variationnels, la distillation, le RLHF et la détection de dérive. Elle est asymétrique, donc ce n’est pas une distance, toujours positive ou nulle, et nulle seulement si les deux distributions sont égales. Les statistiques inférentielles utiles : l’intervalle de confiance, car une métrique mesurée sur deux cents exemples de test est incertaine de plusieurs points ; les tests d’hypothèse, le modèle B est-il vraiment meilleur que A ; le bootstrap, qui rééchantillonne le test pour estimer la variabilité.

La synthèse : vecteurs, points ; produit scalaire, accord ; normes, longueurs ; matrices, transformations ; gradient, direction de correction ; règle de la chaîne, moteur de la rétropropagation ; probabilités, incertitude ; pertes, hypothèses probabilistes. Pièges : confondre le produit élément par élément et le produit matriciel ; oublier de normaliser ; négliger l’a priori ; conclure qu’un modèle est meilleur sur une différence non significative. Questions de réflexion : pourquoi la similarité cosinus est-elle préférée à la distance euclidienne pour les textes ? Que se passerait-il si le gradient était presque nul partout ? Exercices : calculer à la main produit scalaire, norme et cosinus pour les vecteurs trois, un et un, deux ; dériver la perte par rapport au poids et au biais ; implémenter une descente de gradient pour la régression linéaire et tracer la perte pour trois learning rates. Critères de réussite de l’exercice avancé : écart relatif entre gradient analytique et numérique inférieur à un sur dix mille, obtenu : environ un virgule six sur un million ; paramètres à cinq pour cent de trois et deux, obtenu après deux mille itérations de pas zéro virgule zéro un : environ deux virgule neuf sept cinq et deux virgule zéro quatre sept. Mini étude de cas, le paludisme : un test rapide a une sensibilité de quatre-vingt-quinze pour cent et une spécificité de quatre-vingt-dix pour cent. Calculer la probabilité d’être infecté après un test positif dans une zone à faible prévalence, environ deux pour cent, puis dans une zone côtière à forte prévalence, environ vingt pour cent, et conclure pour le déploiement d’un modèle de diagnostic. Pour aller plus loin : Strang, Deisenroth, Faisal et Ong, et la série vidéo Essence of linear algebra de 3Blue1Brown ; Nakkiran sur la double descente.


---

# Chapitre 3 – Python pour la science des données

**Objectifs : maîtriser les bases de NumPy et Pandas ; charger, nettoyer et explorer un jeu de données ; produire des visualisations lisibles ; écrire un premier pipeline de Machine Learning de bout en bout ; comprendre vectorisation, broadcasting et reproductibilité. Prérequis : des notions de programmation et les vecteurs et matrices du chapitre deux.**

Pourquoi Python ? Python n’est pas le langage le plus rapide. Il s’est imposé parce qu’il est lisible, un chercheur prototype en quelques lignes, et parce qu’il sert de colle à des bibliothèques écrites en C, C plus plus et CUDA. Quand vous écrivez un produit de matrices en NumPy ou PyTorch, le calcul ne s’exécute pas en Python : il est délégué à du code optimisé. Python décide, le C calcule.

**L’écosystème en un coup d’œil.** NumPy : le calcul numérique vectoriel, pour manipuler des tableaux. Pandas : les données tabulaires, charger un fichier, filtrer, agréger. Matplotlib : la visualisation de base. Seaborn : la visualisation statistique, cartes de chaleur, distributions, corrélations. Scikit-Learn : le ML classique. TensorFlow et PyTorch : le Deep Learning sur GPU. Polars : des tableaux de données très rapides pour les gros fichiers. XGBoost et LightGBM : le gradient boosting. Hugging Face : les modèles pré-entraînés pour le texte, la vision, les grands modèles de langage.

**NumPy en trente secondes.** C’est la bibliothèque fondamentale du calcul scientifique, qui manipule des tableaux multidimensionnels, les arrays, avec une implémentation optimisée en C. En IA, presque toutes les données, images, vecteurs, matrices de poids, sont des tableaux NumPy. Contrairement aux listes Python, NumPy autorise des opérations vectorisées sans boucle explicite. Un array est un bloc de mémoire contigu, de type unique, ce qui permet au processeur d’appliquer la même opération à plusieurs nombres d’un coup. Une boucle Python sur un million d’éléments peut être cinquante à cent fois plus lente que l’opération vectorisée. Le broadcasting combine des tableaux de formes différentes en étirant virtuellement la dimension de taille un. Le code du manuel : mille exemples de trois caractéristiques ; une moyenne et un écart-type par colonne ; on standardise en retranchant et divisant colonne par colonne ; on multiplie par une matrice de poids de trois sur quatre ; la fonction maximum de zéro applique ReLU ; la forme obtenue est mille, quatre ; après standardisation, la moyenne vaut zéro et l’écart-type un. Erreur fréquente : confondre axis égale zéro, qui donne une valeur par colonne, et axis égale un, une valeur par ligne ; l’axe indiqué est la dimension qui disparaît.

**Pandas, le tableur programmable.** Le manuel part de six clients à Tana, Toamasina et Mahajanga, avec âge, segment, date et revenu. On charge le fichier, on regarde les premières lignes et les statistiques descriptives pour contrôler les données avant toute analyse ; on filtre avec un masque booléen, les clients de plus de trente ans ; on agrège, le revenu moyen par ville. Les compléments indispensables : la méthode info montre types et valeurs manquantes ; la moyenne de la table des valeurs manquantes donne le pourcentage de valeurs absentes par colonne ; on type les dates ; on joint deux tables sur un identifiant, comme avec RECHERCHEV ; on croise deux variables dans un tableau croisé en prenant une médiane. Astuce : évitez le traitement ligne par ligne sur de gros volumes, préférez les opérations vectorisées ; pour plusieurs gigaoctets, passez à Polars ou DuckDB.

**Un premier pipeline de Machine Learning en dix lignes.** On charge le jeu iris, cent cinquante fleurs, quatre mesures, trois espèces. On réserve vingt pour cent des données, soit trente exemples, pour le test, en fixant le hasard. On entraîne une forêt de cent arbres, on prédit sur le test que le modèle n’a jamais vu, on mesure l’accuracy. Le résultat est un virgule zéro, un score parfait ; mais sur trente exemples seulement, il est peu informatif, l’intervalle de confiance est large ; pour comparer des modèles, utilisez la validation croisée. L’API de Scikit-Learn est une grammaire commune : fit apprend, predict prédit, transform transforme, score évalue ; remplacer un modèle par un autre revient à changer une ligne, un choix d’ingénierie qui a fait le succès de la bibliothèque.

**Bonnes pratiques industrielles.** Reproductibilité : fixer les graines, versions des bibliothèques figées dans un fichier de dépendances. Environnements isolés : un environnement virtuel par projet. Du notebook au code : explorer dans un notebook, puis déplacer le code stable dans des modules testés. Typage et style : des outils de formatage et des annotations de type. Ne jamais publier de données sensibles ni de clés d’API. Synthèse : Python orchestre, des bibliothèques compilées calculent ; NumPy, tableaux vectorisés ; Pandas, tables ; Scikit-Learn, API commune. Pièges : des boucles Python sur des arrays ; mélanger des types dans une colonne ; oublier la graine ; un code non reproductible issu d’un notebook exécuté dans le désordre. Questions de réflexion : pourquoi une liste Python est-elle lente pour le calcul numérique, et quels risques à n’utiliser que des notebooks en production ? Exercices : créer une matrice cinq par trois aléatoire et calculer moyenne et écart-type par colonne ; la standardiser sans boucle et vérifier moyenne zéro et écart-type un ; mesurer le gain de la vectorisation sur un produit scalaire d’un million d’éléments, de l’ordre de deux cent cinquante fois dans la mesure du manuel, selon la machine. Mini étude de cas : les ventes d’une épicerie à Toamasina, deux ans de ventes journalières par produit ; avec Pandas, identifier les dix produits les plus vendus, la saisonnalité mensuelle et l’impact des jours fériés. Ressources : McKinney, VanderPlas, l’article de Scikit-Learn dans JMLR, l’article NumPy dans Nature, Google Colab pour travailler dans le navigateur.


---

# Chapitre 4 – Prétraitement et exploration des données

**Objectifs : identifier les problèmes classiques d’un jeu de données brut ; traiter valeurs manquantes, aberrantes et doublons ; encoder les variables catégorielles et normaliser les variables continues ; explorer visuellement ; éviter la fuite de données et concevoir de bonnes variables. Prérequis : Python et Pandas, moyenne, écart-type et quartiles.**

Pourquoi ? Garbage in, garbage out : un modèle n’apprend que ce que les données lui montrent. Dans l’industrie, on estime couramment que soixante à quatre-vingts pour cent du temps d’un projet est consacré aux données. Un modèle simple sur des données propres bat presque toujours un modèle sophistiqué sur des données sales. L’image du manuel : le modèle est le cuisinier, les données sont les ingrédients. Le meilleur chef du monde ne fera rien de bon avec des légumes pourris, mal pesés ou étiquetés au hasard. Le prétraitement, c’est laver, éplucher et peser.

**Six problèmes typiques.** Les valeurs manquantes : imputer par la moyenne, la médiane ou les plus proches voisins, ou supprimer. Les doublons : supprimer les lignes répétées. Les valeurs aberrantes : méthode de l’écart interquartile, score Z, ou forêt d’isolation. Les variables catégorielles écrites en texte : encodage one-hot, ordinal ou par la cible. Les échelles différentes, l’âge de zéro à cent contre le revenu de zéro à cent mille : standardisation ou mise à l’échelle Min-Max. Le déséquilibre de classes, quatre-vingt-dix-neuf pour cent de négatifs : pondération, suréchantillonnage SMOTE, sous-échantillonnage.

**Valeurs manquantes : comprendre pourquoi elles manquent.** Trois mécanismes. Complètement aléatoire : l’absence ne dépend de rien, par exemple un capteur qui saute au hasard ; une imputation simple est acceptable. Aléatoire conditionnel : elle dépend d’autres variables observées, par exemple les jeunes renseignent moins leur revenu ; on impute par un modèle, plus proches voisins ou imputation itérative. Non aléatoire : elle dépend de la valeur manquante elle-même, par exemple les hauts revenus ne déclarent pas ; on ajoute un indicateur manquant, un biais reste possible. Astuce : ajoutez souvent une colonne binaire, car le fait qu’une valeur soit absente est parfois une information prédictive en soi.

**Valeurs aberrantes.** Le score Z : l’écart à la moyenne en nombre d’écarts-types, on signale souvent au-delà de trois en valeur absolue ; mais il est sensible aux aberrants eux-mêmes, qui gonflent l’écart-type. L’écart interquartile : la différence entre troisième et premier quartile ; est aberrant ce qui est inférieur au premier quartile moins un virgule cinq fois cet écart, ou supérieur au troisième quartile plus un virgule cinq fois cet écart ; méthode robuste. Erreur fréquente : supprimer automatiquement tous les aberrants. En détection de fraude ou de panne, l’aberrant est le signal recherché.

**Normalisation.** La standardisation, retrancher la moyenne et diviser par l’écart-type : par défaut, pour les modèles linéaires, les machines à vecteurs de support, les réseaux. Le Min-Max : valeurs bornées comme les pixels. Le Robust Scaler, qui utilise la médiane et l’écart interquartile : en présence d’aberrants. Le logarithme de un plus x : variables très asymétriques, revenus, prix. Pourquoi normaliser ? Pour les méthodes à distances, plus proches voisins, K-Means, sinon la variable à grande échelle domine ; pour la descente de gradient, une fonction de coût étirée converge lentement, normaliser la rend plus ronde ; les arbres de décision, eux, sont insensibles à l’échelle.

**Encodage des catégories.** One-hot : une colonne zéro ou un par catégorie, pas d’ordre artificiel, mais explose s’il y a beaucoup de catégories. Ordinal : petit zéro, moyen un, grand deux ; compact, mais invente un ordre s’il n’existe pas. Target encoding : remplacer par la moyenne de la cible pour la catégorie ; gère les fortes cardinalités, mais risque de fuite, à calculer en validation croisée. Embeddings : un vecteur appris, qui capture les similarités mais nécessite un réseau.

**Déséquilibre de classes.** Avec un pour cent de fraudes, un modèle qui prédit toujours non-fraude obtient quatre-vingt-dix-neuf pour cent d’accuracy et ne sert à rien. Solutions : pondérer la perte ; suréchantillonner, SMOTE crée des exemples synthétiques par interpolation entre voisins ; sous-échantillonner ; ou ajuster le seuil de décision, souvent la solution la plus simple et la plus efficace.

**L’exploration visuelle.** L’analyse exploratoire des données, EDA, consiste à explorer avant de construire un modèle : histogrammes, boîtes à moustaches, nuages de points, matrices de corrélation. Le coefficient de Pearson reste entre moins un et un et ne mesure que les relations linéaires : une relation en U parfaite peut donner une valeur proche de zéro. Pour les relations monotones non linéaires, on utilise Spearman ; pour les dépendances générales, l’information mutuelle. Erreur fréquente : corrélation n’est pas causalité. Les ventes de glaces et les noyades sont corrélées, à cause de la chaleur. Un modèle prédictif exploite les corrélations ; une décision, politique publique ou traitement médical, exige un raisonnement causal.

**Les recettes Scikit-Learn.** Le code du manuel construit un pipeline de prétraitement : imputation des valeurs manquantes numériques par la médiane, standardisation, encodage one-hot des catégories qui ignore les modalités inconnues. Le ColumnTransformer applique à chaque colonne le traitement adapté, et le Pipeline enchaîne prétraitement et modèle. L’ajustement se fait sur le train seulement : c’est ce qui évite la fuite de données. À retenir : un pipeline automatise la préparation, réduit les erreurs et assure la reproductibilité.

La fuite de données est l’erreur la plus fréquente et la plus coûteuse. Elle survient quand une information indisponible au moment de la prédiction se glisse dans l’entraînement ; le modèle paraît excellent en test, puis s’effondre en production. Quatre types. Prétraitement sur tout le jeu avant le découpage : remède, un pipeline ajusté sur le train. Variable du futur, par exemple prédire un défaut de crédit avec le nombre de relances : vérifier la date de disponibilité de chaque variable. Doublons entre train et test, le même patient dans les deux : découpage par groupe. Séries temporelles mélangées : découpage chronologique.

**Le feature engineering.** Créer de bonnes variables vaut souvent plus qu’un meilleur algorithme : des ratios, dette sur revenu ; des agrégats temporels, montant moyen des sept derniers jours ; des dates décomposées, jour de la semaine, fin de mois, cruciale pour le mobile money les jours de paie ; des distances géographiques ; des interactions. Le Deep Learning automatise cette étape pour les images et le texte ; sur les données tabulaires, l’expertise métier reste décisive.

Synthèse et pièges : comprendre le mécanisme des manquants, traiter les aberrants avec discernement, normaliser selon le modèle, encoder sans inventer d’ordre, gérer le déséquilibre, éviter la fuite. Pièges : normaliser avant le découpage ; supprimer des aberrants qui sont le signal ; target encoding sans validation croisée ; découpage aléatoire sur séries temporelles. Réflexion : pourquoi un arbre n’a-t-il pas besoin de normalisation ? Une variable très prédictive est-elle toujours une bonne variable ? Exercices : sur Titanic, calculer le pourcentage de valeurs manquantes par colonne ; construire un ColumnTransformer complet dans un Pipeline ; démontrer expérimentalement une fuite en comparant l’accuracy avant et après découpage, sachant que la fuite rend l’estimation optimiste sans garantie d’écart élevé. Mini étude de cas, microcrédit à Fianarantsoa : prédire les retards de remboursement ; les revenus sont souvent non déclarés, donc non aléatoires ; les clients ruraux sont sous-représentés ; une colonne nombre de visites de recouvrement existe. Quelles décisions de prétraitement ? Quelle colonne fuit ? Réponse attendue : le nombre de visites de recouvrement. Références : Kuhn et Johnson ; Kaufman sur les fuites ; Chawla sur SMOTE ; Little et Rubin ; Kapoor et Narayanan en deux mille vingt-trois ; Grinsztajn sur la supériorité des arbres sur les données tabulaires.


## Partie II – Le cœur du Machine Learning

Cette deuxième partie construit le cœur de la discipline : apprendre à partir d’exemples étiquetés ou non, mesurer honnêtement la qualité d’un modèle, puis passer aux réseaux de neurones profonds qui préparent les modèles de langage. À l’issue de cette partie, vous saurez choisir, entraîner et interpréter un modèle supervisé ou non supervisé ; évaluer et valider un modèle sans vous tromper sur sa performance réelle ; comprendre comment apprend un réseau de neurones, de la rétropropagation aux grandes architectures.


---

# Chapitre 5 – Le Machine Learning supervisé

**Objectifs : distinguer régression et classification ; comprendre intuitivement six algorithmes majeurs ; savoir lequel choisir ; les implémenter avec Scikit-Learn ; maîtriser régularisation, hyperparamètres, interprétabilité et calibration.**

**Régression contre classification.** Sortie : un nombre continu contre une catégorie. Exemple : le prix d’un logement contre un courriel spam ou non. Métriques : erreur absolue moyenne, racine de l’erreur quadratique, R carré, contre accuracy, F1, AUC. Perte typique : l’erreur quadratique contre l’entropie croisée.

**Panorama.** La régression linéaire : une ligne droite qui minimise l’erreur ; simple, interprétable, mais gère mal le non linéaire. La régression logistique : une ligne qui sépare deux classes ; rapide, probabilités bien calibrées, mais frontière linéaire. Les plus proches voisins : dis-moi qui sont tes voisins ; aucune hypothèse, mais lent en inférence et sensible à l’échelle. L’arbre de décision : une cascade de questions oui ou non ; interprétable, mais surapprend vite. La forêt aléatoire : un vote d’arbres ; robuste, peu de réglages, mais boîte noire et gourmande. Le gradient boosting : chaque arbre corrige le précédent ; meilleures performances sur données tabulaires, mais réglages fins requis. Les machines à vecteurs de support : une frontière à marge maximale ; efficace en haute dimension, difficile à interpréter.

**La régression linéaire.** Au dix-neuvième siècle, Gauss et Legendre cherchaient à prédire la trajectoire des astres à partir de mesures imprécises : la méthode des moindres carrés choisit la droite qui minimise la somme des carrés des écarts, les résidus. Deux siècles plus tard, c’est toujours la baseline de tout projet de régression. Avec plusieurs variables, la fonction de perte est convexe : il existe une solution exacte, l’équation normale ; pour de très grands jeux de données, on préfère la descente de gradient. Pourquoi le carré ? Il pénalise davantage les grosses erreurs, il est dérivable partout, et il correspond au maximum de vraisemblance sous bruit gaussien.

**Le compromis biais-variance.** L’erreur attendue sur un nouveau point se décompose en biais au carré, plus variance, plus bruit irréductible. L’image du tireur à l’arc : fort biais, flèches groupées mais loin du centre ; forte variance, flèches dispersées autour du centre ; le bon modèle vise juste et tremble peu. Augmenter la complexité réduit le biais mais augmente la variance.

**La régularisation.** Quand il y a beaucoup de variables ou des variables corrélées, les poids deviennent énormes et instables. Ridge, avec pénalité sur la somme des carrés des poids, rétrécit tous les poids ; géométriquement, une contrainte en forme de cercle. Lasso, avec pénalité sur la somme des valeurs absolues, met des poids exactement à zéro, donc sélectionne des variables ; une contrainte en forme de losange dont les coins touchent les axes. Elastic Net combine les deux. L’hyperparamètre lambda règle le compromis : zéro, régression classique ; grand, modèle très simple ; on le choisit par validation croisée.

**La régression logistique.** On veut une probabilité entre zéro et un. On calcule un score linéaire puis on l’écrase avec la sigmoïde, une courbe en S. On minimise l’entropie croisée binaire ; le gradient prend une forme remarquablement simple, erreur fois entrée, comme en régression linéaire. Interprétation : l’exponentielle d’un poids est un odds ratio ; si le poids de l’âge est zéro virgule zéro cinq, chaque année supplémentaire multiplie la cote du risque par environ un virgule zéro cinq. Banques et médecins l’apprécient.

**Plus proches voisins et machines à vecteurs de support.** Les plus proches voisins n’ont aucun entraînement : on mémorise les données puis on vote parmi les k voisins les plus proches ; k petit, variance forte ; k grand, biais fort ; ils souffrent de la malédiction de la dimension : en dimension cent, tous les points sont presque à la même distance. Les SVM cherchent la frontière qui maximise la marge avec les points les plus proches, les vecteurs de support ; l’astuce du noyau permet des frontières non linéaires en calculant implicitement des produits scalaires dans un espace de plus grande dimension.

**L’arbre de décision, un questionnaire.** À chaque nœud, l’algorithme teste toutes les questions possibles, par exemple revenu supérieur à quarante mille euros, et choisit celle qui rend les deux groupes les plus purs. La pureté se mesure par l’indice de Gini, un moins la somme des carrés des proportions, zéro étant parfaitement pur ; ou par l’entropie, avec un gain d’information ; en régression, par la réduction de variance. Sans limite, l’arbre pousse jusqu’à une feuille par exemple : il mémorise. On le contraint par la profondeur maximale, un minimum d’exemples par feuille, ou l’élagage.

**Les méthodes d’ensemble.** La forêt aléatoire, idée de Breiman en deux mille un : un arbre seul est instable ; on entraîne des centaines d’arbres sur des échantillons bootstrap et des sous-ensembles aléatoires de variables, puis on fait voter. Décorréler les arbres réduit la variance de la moyenne. C’est la sagesse des foules : demander le poids d’un zébu à cinq cents personnes au marché donne une moyenne étonnamment juste, à condition que chacun estime indépendamment ; la forêt force cette indépendance. Le gradient boosting construit des arbres en série : chaque nouvel arbre apprend à corriger les erreurs, plus précisément le gradient négatif de la perte, de l’ensemble précédent, avec un pas de rétrécissement ; il réduit surtout le biais. Comparaison : la forêt est parallèle, réduit la variance, a peu de réglages ; XGBoost, LightGBM et CatBoost sont séquentiels avec optimisations, état de l’art sur le tabulaire, gèrent nativement les valeurs manquantes ; les réseaux de neurones sont souvent inférieurs sur le tabulaire mais état de l’art sur images et texte. À retenir : sur des données tabulaires, commencez par une régression logistique comme baseline, puis LightGBM ou XGBoost.

**Les hyperparamètres.** Grid search : toutes les combinaisons, exhaustif mais explose. Random search : des combinaisons au hasard, plus efficace quand peu d’hyperparamètres comptent, selon Bergstra et Bengio en deux mille douze. Optimisation bayésienne, avec Optuna : économe en essais. Successive halving et Hyperband : on élimine tôt les mauvaises configurations.

**Interprétabilité.** Un régulateur bancaire, un médecin ou un juge doit comprendre une décision ; l’AI Act l’exige pour les systèmes à haut risque. Les coefficients des modèles linéaires, globaux. L’importance par permutation : mélanger une colonne et mesurer la chute de performance. SHAP, valeurs de Shapley : partager équitablement la prédiction entre les variables, par la théorie des jeux, local et global. LIME : approcher localement le modèle par un modèle linéaire. Les courbes de dépendance partielle. Erreur fréquente : l’importance Gini native des forêts favorise les variables à nombreuses valeurs distinctes, comme des identifiants ; préférez la permutation ou SHAP.

**Calibration.** Un modèle est calibré si, parmi les cas où il annonce quatre-vingts pour cent, quatre-vingts pour cent sont effectivement positifs. Les SVM, forêts et réseaux profonds sont souvent mal calibrés. On le vérifie avec une courbe de fiabilité et le score de Brier, on corrige par Platt scaling ou régression isotonique. Indispensable dès que la probabilité sert à calculer un coût.

**Choisir un algorithme.** Peu de données et besoin d’interprétabilité : régression logistique ou arbre. Tabulaire et performance maximale : XGBoost ou LightGBM. Images : réseau convolutif. Texte long : Transformer. Données géographiques : forêt aléatoire avec variables spatiales. Très haute dimension et peu d’exemples : SVM linéaire ou Lasso. Probabilités fiables : logistique ou boosting avec calibration.

Exercice pratique, niveau intermédiaire : sur le jeu California Housing, un Gradient Boosting Regressor de deux cents arbres de profondeur trois, évalué par validation croisée à cinq plis avec le R carré. Prolongement : comparer régression linéaire, Ridge, forêt aléatoire et boosting par histogrammes ; tracer les valeurs SHAP du meilleur modèle ; sont-elles cohérentes avec l’intuition économique ? Cas réels : scoring de crédit avec explications SHAP fournies au client ; prédiction de réadmission hospitalière et de risques à l’accouchement ; prédiction des rendements rizicoles à partir de la météo et d’images satellites Sentinel-2 ; durée de vie restante de machines ; détection de phishing et de logiciels malveillants. Recherche : les modèles de fondation pour données tabulaires, comme TabPFN, prédisent sans entraînement classique, par apprentissage en contexte ; pourront-ils détrôner le gradient boosting ? Le débat reste ouvert, tout comme l’explication causale des prédictions.

Synthèse : le supervisé apprend une fonction qui approche la réponse ; les modèles linéaires sont la baseline interprétable ; la régularisation contrôle la variance ; les arbres découpent l’espace ; les ensembles dominent le tabulaire ; on choisit les hyperparamètres par validation croisée, on explique avec SHAP, on calibre. Pièges : sauter la baseline ; interpréter des coefficients non standardisés ; régler les hyperparamètres sur le test ; utiliser une probabilité non calibrée pour une décision chiffrée. Réflexion : pourquoi Lasso met-il des poids exactement à zéro et pas Ridge ? Pourquoi le boosting est-il plus sensible au bruit des étiquettes que la forêt ? Exercices : calculer l’indice de Gini d’un nœud de trente oui et dix non, un moins zéro virgule soixante-quinze au carré et zéro virgule vingt-cinq au carré, égale zéro virgule trois cent soixante-quinze ; tracer l’erreur d’un arbre en fonction de la profondeur de un à vingt et repérer le surapprentissage, la profondeur se choisissant sur la validation jamais sur le test ; implémenter la régression logistique en NumPy et la comparer à Scikit-Learn, les coefficients étant égaux à dix puissance moins quatre près, écart observé cinq sur dix millions, même accuracy de zéro virgule neuf cent cinquante-huit. Mini étude de cas : prédire le rendement du riz dans la région Alaotra-Mangoro, huit cents parcelles sur cinq ans, avec pluviométrie, température, semence, surface et indice de végétation satellite ; proposer une baseline, un modèle avancé, une stratégie de validation, attention aux années et aux parcelles, et une manière d’expliquer les prédictions aux agriculteurs. Références : Breiman, Friedman, Tibshirani, Cortes et Vapnik ; Chen et Guestrin pour XGBoost ; Ke pour LightGBM ; Lundberg et Lee pour SHAP ; Hollmann et ses collègues dans Nature en deux mille vingt-cinq ; les livres de Hastie, James, Molnar.


---

# Chapitre 6 – Le Machine Learning non supervisé

**Objectifs : comprendre l’objectif du non supervisé ; maîtriser K-Means et DBSCAN ; utiliser PCA et t-SNE ; interpréter sans étiquettes ; formaliser K-Means et PCA, évaluer un clustering, détecter des anomalies. Prérequis : distances, valeurs propres, normalisation.**

Pourquoi ? L’étiquetage coûte cher : un radiologue, un juriste ou un agronome doit annoter chaque exemple. Or l’immense majorité des données du monde n’a pas d’étiquette. Que peut-on apprendre des données seules ? Des groupes naturels, des directions importantes, des points anormaux.

Le clustering regroupe automatiquement des observations similaires sans connaître leur catégorie. Les méthodes : K-Means, K centres dont chacun attire ses voisins, pour des groupes ronds et équilibrés, mais il faut choisir K ; DBSCAN, un groupe est une zone dense, pour les formes arbitraires et la détection d’aberrants, sensible aux paramètres ; la classification hiérarchique, on fusionne les plus proches, pour les petits jeux avec dendrogramme, coût quadratique ; le mélange gaussien, chaque groupe est une gaussienne, appartenance probabiliste ; HDBSCAN, DBSCAN multi-densités, plus lent.

**K-Means en quatre étapes.** Un : initialisation, placer K centres au hasard. Deux : affectation, chaque point rejoint le centre le plus proche. Trois : mise à jour, chaque centre se déplace au barycentre de son groupe. Quatre : répéter jusqu’à ce que rien ne bouge. Mathématiquement, K-Means minimise l’inertie, la somme des distances au carré de chaque point à son centre. L’étape deux minimise l’inertie à centres fixés ; l’étape trois la minimise à affectations fixées, car la moyenne minimise la somme des carrés. L’inertie décroît donc à chaque itération : l’algorithme converge toujours, mais vers un minimum local, d’où l’initialisation k-means plus plus, avec des centres initiaux éloignés, et plusieurs redémarrages.

**Choisir K et évaluer sans étiquettes.** La méthode du coude : tracer l’inertie en fonction de K et chercher la cassure. Le score silhouette : pour chaque point, la différence entre la distance moyenne au groupe voisin et la distance moyenne à son groupe, divisée par le plus grand des deux ; proche de un, bien placé ; négatif, mal affecté. Les indices de Davies-Bouldin et Calinski-Harabasz. Et surtout la validation métier : les groupes ont-ils un sens pour l’entreprise ? Limites : K-Means suppose des groupes sphériques de tailles comparables, dépend de l’échelle, échoue sur des croissants ou des anneaux. DBSCAN : un point est cœur s’il a au moins un nombre minimal de voisins dans un rayon donné ; les groupes sont les composantes connexes de points cœurs ; le reste est du bruit. Erreur fréquente : croire que les clusters existent forcément. K-Means trouve toujours K groupes, même dans des données parfaitement uniformes ; vérifiez la stabilité en relançant avec d’autres graines et des sous-échantillons.

Réduction de dimension : voir en deux dimensions ce qui vit en cent. La PCA, linéaire et rapide, pour la compression et le prétraitement. t-SNE, non linéaire, pour la visualisation exploratoire. UMAP, non linéaire, qui préserve souvent mieux la structure globale, point débattu. L’autoencodeur, appris par un réseau, pour la compression, le débruitage et les anomalies. L’image de la PCA : l’ombre d’un objet ; photographier une théière sous le bon angle suffit à la reconnaître en deux dimensions ; la PCA cherche le meilleur angle, là où les données s’étalent le plus, donc où l’information est la plus riche. On centre les données, on calcule la covariance, puis ses vecteurs propres triés par valeurs propres décroissantes ; la première composante est la direction de variance maximale ; la part de variance expliquée par les k premières est la somme de leurs valeurs propres sur la somme totale ; en pratique on passe par la décomposition en valeurs singulières. t-SNE convertit les distances en probabilités de voisinage, gaussienne en haute dimension et loi de Student à queue lourde en deux dimensions, puis minimise la divergence de Kullback-Leibler entre les deux ; il préserve les voisinages locaux mais pas les distances globales ni la taille des groupes. Erreur fréquente : interpréter la distance entre deux îlots ou la taille d’un îlot ; ce sont des artefacts ; le résultat dépend aussi fortement de la perplexité.

Le code du manuel sur le jeu wine, cent soixante-dix-huit vins, treize variables : on standardise, on garde les composantes qui conservent quatre-vingt-quinze pour cent de la variance, on teste K de deux à huit avec le score silhouette. Résultat : zéro virgule deux cent soixante-dix pour K égale deux, zéro virgule deux cent quatre-vingt-dix-neuf pour trois, zéro virgule deux cent soixante et un pour quatre, puis des valeurs décroissantes jusqu’à zéro virgule cent soixante et onze pour huit. Le maximum à trois est cohérent avec les trois cultivars.

**Détection d’anomalies.** Isolation Forest : un point anormal s’isole en peu de coupures aléatoires. One-Class SVM : une frontière autour des données normales. Autoencodeur : une erreur de reconstruction élevée signale une anomalie. LOF : une densité locale plus faible que celle des voisins. Cas réels : segmentation des clients de mobile money, petits commerçants, salariés, transferts de la diaspora ; détection de connexions anormales sur un réseau universitaire par Isolation Forest sur des journaux ; sous-types de patients diabétiques ; zonage agro-écologique de parcelles par images satellites ; vibrations anormales sur des pompes. Recherche : l’apprentissage auto-supervisé et contrastif, SimCLR, DINO, a largement remplacé le non supervisé classique pour apprendre des représentations. Questions ouvertes : comment évaluer objectivement un clustering ? Comment garantir que des groupes découverts ne reflètent pas un biais de collecte ?

Synthèse : K-Means minimise l’inertie, pour des groupes ronds ; DBSCAN suit la densité ; PCA projette sur les directions de variance maximale ; t-SNE et UMAP visualisent les voisinages ; l’évaluation combine indices internes et sens métier. Pièges : oublier de normaliser ; croire aux clusters sans test de stabilité ; surinterpréter t-SNE ; choisir K uniquement par le coude. Réflexion : pourquoi K-Means échoue-t-il sur deux croissants imbriqués ? Pourquoi la PCA peut-elle supprimer une information utile à la classification ? Exercices : deux itérations de K-Means à la main sur six points en deux dimensions, un un, un deux, deux un, huit huit, neuf huit, huit neuf, avec centres initiaux un un et neuf huit ; les centroïdes deviennent un virgule trente-trois, un virgule trente-trois, et huit virgule trente-trois, huit virgule trente-trois, dès la première itération, puis ne changent plus. Comparer K-Means et DBSCAN sur deux lunes, trois cents points : K-Means ne sépare pas les lunes, indice de Rand ajusté de zéro virgule vingt-quatre, DBSCAN avec un rayon de zéro virgule deux et cinq voisins minimum les sépare, indice de un. Implémenter la PCA par décomposition en valeurs singulières et vérifier les variances expliquées : trente-six virgule deux, dix-neuf virgule deux et onze virgule un pour cent. Mini étude de cas : segmenter les clients d’un opérateur télécom, cinq cent mille abonnés, avec recharges, appels, data, transferts d’argent, région ; proposer un pipeline de normalisation, PCA et clustering, un moyen de choisir K et une façon de présenter les segments au marketing. Références : MacQueen, Ester pour DBSCAN, van der Maaten et Hinton pour t-SNE, McInnes pour UMAP, Liu, Ting et Zhou pour Isolation Forest, Caron et Chen pour DINO et SimCLR.

---

# Partie II – Le cœur du Machine Learning

La deuxième partie du cours nous fait passer des fondations aux méthodes qui apprennent réellement à partir des données. Nous allons étudier comment entraîner des modèles, comment mesurer leurs performances et comment comprendre les réseaux de neurones profonds.

Retenez une idée essentielle : construire un modèle qui donne de bons résultats sur les exemples déjà vus ne suffit pas. Il faut vérifier qu’il fonctionne aussi sur des données nouvelles, dans des conditions proches de celles de son utilisation réelle.

## Chapitre 7 – Évaluation, validation et sélection

Dans ce chapitre, nous allons apprendre à évaluer correctement un modèle. Nous allons distinguer les ensembles d’entraînement, de validation et de test ; comprendre les métriques de classification et de régression ; diagnostiquer le surapprentissage et le sous-apprentissage ; enfin, comparer plusieurs modèles sans surestimer leurs performances.

Un modèle n’a de valeur que s’il fonctionne sur des données qu’il n’a jamais rencontrées. Une évaluation mal conçue peut donner l’illusion d’un excellent résultat alors que le système échouera dès sa mise en production.

### 7.1. Train, validation et test : les trois enveloppes

Imaginez que vous préparez un examen. Les exercices du manuel servent à apprendre : c’est l’ensemble d’entraînement, ou *train set*. Les examens blancs servent à ajuster votre méthode de révision : c’est l’ensemble de validation, ou *validation set*. Enfin, l’examen final est conservé dans une enveloppe fermée jusqu’à la fin : c’est l’ensemble de test, ou *test set*.

L’ensemble d’entraînement sert à ajuster les paramètres du modèle. L’ensemble de validation sert à choisir les hyperparamètres, comparer les variantes et déterminer le seuil de décision. L’ensemble de test sert uniquement à estimer la performance finale, une fois les choix terminés.

Il ne faut pas consulter continuellement le test pour améliorer le modèle. Si vous le faites, même indirectement, vous finissez par adapter votre système à cet ensemble. Le test ne représente alors plus une évaluation indépendante.

Il existe plusieurs manières de découper les données. Le découpage stratifié conserve approximativement la proportion des classes dans chaque ensemble. Le découpage par groupes évite qu’un même patient, client ou terrain agricole apparaisse à la fois dans l’entraînement et dans le test. Le découpage temporel entraîne sur le passé et évalue sur le futur ; il est indispensable pour les ventes, la météo ou la finance.

### 7.2. Les métriques de classification

Une métrique est un indicateur qui permet de mesurer une performance. Mais toutes les métriques ne répondent pas à la même question.

L’accuracy, ou exactitude, répond à la question : sur cent prédictions, combien sont correctes ? La précision répond à une autre question : lorsque le modèle annonce un résultat positif, à quelle fréquence a-t-il raison ? Le rappel demande : parmi tous les cas réellement positifs, combien le modèle a-t-il réussi à retrouver ?

Le score F1 combine précision et rappel au moyen d’une moyenne harmonique. Il devient faible dès que l’une de ces deux valeurs est faible. Une variante appelée F bêta permet de donner davantage d’importance au rappel ou à la précision selon le besoin.

L’AUC-ROC mesure la capacité du modèle à distinguer les classes lorsque le seuil de décision varie. L’AUC-PR, qui s’appuie sur la précision et le rappel, est souvent plus informative lorsque la classe positive est rare, comme dans la détection de fraude. Enfin, la log-loss évalue la qualité des probabilités annoncées : elle pénalise fortement une prédiction très confiante mais fausse.

Prenons l’exemple du manuel : mille transactions, dont quarante cas positifs. Le modèle identifie trente vrais positifs, produit vingt faux positifs, manque dix cas positifs et reconnaît correctement neuf cent quarante cas négatifs. L’accuracy atteint quatre-vingt-dix-sept pour cent. Pourtant, la précision n’est que de soixante pour cent, le rappel de soixante-quinze pour cent et le F1 d’environ zéro virgule soixante-sept. Une accuracy élevée peut donc masquer un résultat insuffisant sur la classe qui nous intéresse.

### 7.3. La matrice de confusion et le coût des erreurs

La matrice de confusion classe les prédictions en quatre catégories. Le vrai positif est un cas positif correctement détecté. Le faux positif est une alerte injustifiée. Le faux négatif est un cas positif manqué. Le vrai négatif est un cas négatif correctement reconnu.

Ces erreurs n’ont pas toujours le même coût. Dans la détection de fraude, un faux négatif peut laisser passer une transaction frauduleuse. Un faux positif peut bloquer injustement un client honnête.

Il ne faut donc pas considérer le seuil de zéro virgule cinq comme une règle universelle. Le seuil doit dépendre des conséquences métier. Le manuel donne l’exemple d’une fraude manquée coûtant cinq cent mille ariary et d’un blocage injustifié coûtant cinq mille ariary. Avec des probabilités correctement calibrées, le seuil de décision peut alors être proche de zéro virgule zéro un. Autrement dit, une probabilité de fraude d’environ un pour cent peut déjà justifier une alerte ou un blocage, selon les règles opérationnelles retenues.

L’erreur fréquente consiste à rapporter uniquement l’accuracy sur un jeu très déséquilibré. Si les fraudes représentent seulement zéro virgule un pour cent des transactions, un système qui prédit toujours « aucune fraude » peut afficher quatre-vingt-dix-neuf virgule neuf pour cent d’accuracy tout en étant totalement inutile pour détecter les fraudes.

### 7.4. Les métriques de régression

Pour une tâche de régression, nous prédisons une valeur numérique. Plusieurs métriques sont possibles.

La MAE, ou erreur absolue moyenne, calcule la moyenne des écarts absolus entre les valeurs réelles et les valeurs prédites. Elle est relativement robuste aux valeurs extrêmes.

La RMSE, ou racine de l’erreur quadratique moyenne, pénalise davantage les grandes erreurs. Elle est donc sensible aux valeurs aberrantes.

Le coefficient R carré mesure la part de variance expliquée par le modèle. Il peut être négatif sur un jeu de test : cela signifie que le modèle fait moins bien qu’une prédiction constante égale à la moyenne.

Le MAPE exprime l’erreur en pourcentage de la valeur réelle. Attention : il devient instable lorsque la valeur réelle est proche de zéro. Il ne convient donc pas à toutes les situations.

Le choix d’une métrique doit être lié à l’usage. Pour prévoir une quantité de médicaments, une erreur absolue peut être facile à interpréter. Pour anticiper une rupture de stock, il faut aussi considérer le coût d’une sous-estimation et celui d’un surstock.

### 7.5. Surapprentissage et sous-apprentissage

Le sous-apprentissage, ou *underfitting*, apparaît lorsque le modèle est trop simple pour apprendre les régularités importantes. Son erreur est élevée sur les données d’entraînement et sur les données de validation.

Le surapprentissage, ou *overfitting*, apparaît lorsque le modèle mémorise les particularités et le bruit des données d’entraînement. L’erreur d’entraînement devient faible, mais l’erreur de validation reste élevée.

Le bon compromis se caractérise par des erreurs d’entraînement et de validation raisonnablement faibles et proches. Pour diagnostiquer ces situations, on observe les courbes d’apprentissage.

En cas de sous-apprentissage, on peut utiliser un modèle plus riche, améliorer les caractéristiques ou réduire la régularisation. En cas de surapprentissage, on peut collecter davantage de données, simplifier le modèle, augmenter la régularisation, utiliser l’augmentation de données ou arrêter l’entraînement plus tôt grâce à l’*early stopping*.

### 7.6. Validation croisée

Lorsque le nombre de données est limité, la validation croisée permet de mieux utiliser les exemples disponibles. Dans une validation croisée à cinq plis, on divise les données en cinq parties. On entraîne le modèle sur quatre parties et on l’évalue sur la cinquième. On répète l’opération cinq fois, en changeant la partie réservée à l’évaluation.

On obtient ainsi plusieurs scores. On rapporte généralement leur moyenne et leur écart-type. Le manuel présente un exemple sur le jeu de données Breast Cancer de Scikit-Learn, avec une régression logistique précédée d’une standardisation. Le score F1 macro moyen observé est de zéro virgule neuf cent soixante-dix-neuf, avec une variabilité de zéro virgule zéro zéro sept.

Lorsque nous réglons les hyperparamètres, une validation croisée imbriquée est plus rigoureuse. La boucle interne choisit les hyperparamètres. La boucle externe estime la performance de l’ensemble de la procédure. Cela évite d’évaluer le modèle sur les mêmes plis qui ont servi à le régler.

Pour comparer deux modèles, une petite différence de score n’est pas forcément significative. On peut utiliser des intervalles de confiance par bootstrap, le test de McNemar ou des comparaisons appariées sur les plis. Il faut rapporter la moyenne et la variabilité, plutôt qu’un seul chiffre isolé.

### Synthèse du chapitre 7

Retenez les points suivants. Séparez toujours les données d’entraînement, de validation et de test. Choisissez une métrique cohérente avec le problème métier. Ne vous fiez pas aveuglément à l’accuracy, surtout lorsque les classes sont déséquilibrées. Choisissez le seuil en fonction du coût des erreurs. Surveillez le surapprentissage et utilisez la validation croisée lorsque les données sont limitées.

Les exercices du chapitre vous demandent de calculer l’accuracy, la précision, le rappel et le F1 à partir d’une matrice de confusion ; de tracer des courbes ROC et précision-rappel ; puis de choisir un seuil qui minimise un coût. La mini étude de cas porte sur le dépistage de la tuberculose à partir de radiographies. Il faut réfléchir à la métrique prioritaire, au seuil et à la validation entre plusieurs hôpitaux.

---

## Chapitre 8 – Deep Learning

Nous abordons maintenant le Deep Learning, ou apprentissage profond. L’objectif est de comprendre comment un réseau de neurones apprend à partir de données, comment les couches se combinent et pourquoi certaines architectures sont adaptées aux images, aux séquences ou aux graphes.

Dans les approches classiques de vision par ordinateur, des experts devaient concevoir manuellement des caractéristiques : contours, textures ou histogrammes de gradients. Cette conception était longue et parfois fragile. Le Deep Learning apprend lui-même des représentations, couche après couche. Les premières couches peuvent détecter des bords, les suivantes des formes, puis les couches plus profondes des objets.

### 8.1. Le neurone artificiel

Un neurone artificiel est une unité de calcul. Il reçoit plusieurs valeurs, les multiplie par des poids, ajoute un biais, puis applique une fonction d’activation.

Imaginez un étudiant évalué selon plusieurs critères : présence, devoirs, participation et examen. Chaque critère contribue au résultat final avec un poids différent. Le neurone fonctionne de manière comparable : il combine les informations en tenant compte de leur importance.

La fonction d’activation introduit une non-linéarité. Sans elle, empiler plusieurs couches linéaires reviendrait mathématiquement à une seule transformation linéaire. Le réseau ne pourrait donc pas apprendre des relations suffisamment complexes.

Parmi les fonctions d’activation, la sigmoïde produit une valeur comprise entre zéro et un. Elle est utile en sortie pour une classification binaire, mais peut saturer et faire disparaître les gradients. La fonction tanh produit des valeurs entre moins un et un. ReLU renvoie zéro pour les valeurs négatives et conserve les valeurs positives ; elle est simple et très utilisée dans les couches cachées. Leaky ReLU conserve une petite pente pour les valeurs négatives. GELU et SiLU sont des fonctions plus douces, fréquentes dans des architectures modernes. Enfin, softmax transforme plusieurs scores en une distribution de probabilités, utile pour une classification multi-classes.

### 8.2. Anatomie d’un réseau multicouche

Un réseau multicouche, ou MLP, est composé d’une couche d’entrée, de couches cachées et d’une couche de sortie. Les informations circulent de l’entrée vers la sortie. Chaque couche applique une transformation, puis une fonction d’activation.

Une couche dense connecte chaque neurone de sortie à toutes les valeurs de la couche précédente. Le nombre de paramètres dépend du nombre d’entrées, du nombre de sorties et des biais. Pour une couche qui transforme vingt valeurs en soixante-quatre neurones, il faut vingt fois soixante-quatre poids, auxquels s’ajoutent soixante-quatre biais.

### 8.3. Comment apprend un réseau : la rétropropagation

L’apprentissage d’un réseau se déroule en quatre étapes.

Première étape : la passe avant, ou *forward pass*. Les données traversent le réseau et produisent une prédiction.

Deuxième étape : le calcul de la perte. On compare la prédiction à la réponse attendue.

Troisième étape : la passe arrière, ou *backward pass*. La rétropropagation calcule comment chaque poids a contribué à l’erreur. Elle utilise la règle de la chaîne pour faire remonter les gradients à travers les couches.

Quatrième étape : la mise à jour. L’optimiseur modifie légèrement les poids afin de réduire la perte.

Imaginez un match perdu. L’entraîneur revoit les actions à rebours : une erreur de défense peut provenir d’une mauvaise passe du milieu de terrain. Chaque joueur reçoit une part de responsabilité et corrige son comportement. La rétropropagation attribue de la même manière une contribution à chaque paramètre.

Dans les réseaux très profonds, les gradients peuvent disparaître ou exploser. Le gradient disparaît lorsqu’il devient progressivement trop petit ; les premières couches apprennent alors difficilement. Il explose lorsqu’il devient trop grand et rend l’entraînement instable.

Plusieurs solutions existent : les fonctions ReLU ou GELU, les initialisations Xavier ou He, la normalisation par lots ou par couche, les connexions résiduelles et le *gradient clipping*. Les architectures LSTM et GRU ont aussi été conçues pour mieux gérer les dépendances dans les séquences.

L’initialisation des poids est importante. Des poids trop grands peuvent amplifier les activations ; des poids trop petits peuvent les réduire excessivement. Xavier est souvent associé à tanh ou à la sigmoïde, tandis que He est adapté à ReLU.

La Batch Normalization normalise les activations à partir du mini-lot. La Layer Normalization normalise les caractéristiques d’un exemple et convient bien aux Transformers.

Pour réduire le surapprentissage, on utilise le Dropout, le weight decay, l’augmentation de données et l’early stopping. Le Dropout désactive aléatoirement certains neurones pendant l’entraînement. Le weight decay pénalise les poids trop importants. L’augmentation de données crée des variantes réalistes, par exemple en tournant, recadrant ou éclaircissant les images. L’early stopping arrête l’entraînement lorsque la performance de validation commence à se dégrader.

Les optimiseurs déterminent comment les poids sont mis à jour. SGD effectue une descente simple. Momentum ajoute une forme d’inertie. RMSProp adapte le pas de mise à jour à chaque paramètre. Adam combine plusieurs mécanismes adaptatifs. AdamW sépare correctement le weight decay et constitue un choix courant pour les Transformers.

Le *learning rate*, ou taux d’apprentissage, contrôle l’ampleur des mises à jour. S’il est trop élevé, l’entraînement peut devenir instable ; s’il est trop faible, l’apprentissage peut être très lent. Un *scheduler* fait évoluer ce taux au cours de l’entraînement, par exemple avec une phase de warmup puis une décroissance.

### 8.4. Les grandes familles d’architectures

Le MLP est adapté aux données tabulaires. Le CNN, ou réseau convolutif, est particulièrement adapté aux images. Le RNN, le LSTM et le GRU traitent des séquences. Le Transformer utilise l’attention et permet un traitement parallèle des séquences. L’autoencodeur apprend à reconstruire ses entrées et peut servir à la compression ou au débruitage. Le GAN oppose un générateur à un discriminateur. Les modèles de diffusion apprennent à retirer progressivement du bruit. Les GNN, ou réseaux de neurones sur graphes, exploitent les relations entre des nœuds.

#### Les CNN en détail

Une image de deux cent vingt-quatre pixels sur deux cent vingt-quatre, avec trois canaux de couleur, contient plus de cent cinquante mille valeurs. Un réseau dense pourrait nécessiter énormément de paramètres dès la première couche et ignorerait les relations locales entre pixels voisins.

Le CNN exploite deux propriétés. La localité : un motif visuel est généralement constitué de pixels voisins. Et le partage des poids : le même filtre peut détecter un motif à différents endroits de l’image.

Une convolution utilise un petit filtre, ou *kernel*, qui glisse sur l’image. À chaque position, il calcule une combinaison des pixels couverts. La carte de caractéristiques, ou *feature map*, représente les réponses de ce filtre. Le *stride* indique le pas de déplacement. Le *padding* ajoute éventuellement une bordure pour contrôler la taille de sortie. Le pooling résume une petite région, par exemple en conservant sa valeur maximale.

Imaginez une loupe qui se déplace sur une image. Chaque filtre est un détective spécialisé : l’un cherche des bords verticaux, l’autre des taches ou des textures. Les couches suivantes combinent ces indices pour reconnaître des formes et des objets.

LeNet-5 est l’une des premières architectures convolutives pratiques. AlexNet a marqué un tournant en deux mille douze grâce à ReLU, au Dropout et au calcul sur GPU. VGG a empilé des filtres de petite taille. ResNet a introduit des connexions résiduelles qui facilitent l’entraînement de réseaux très profonds. EfficientNet ajuste conjointement la profondeur, la largeur et la résolution. YOLO détecte des objets en un seul passage. Vision Transformer découpe l’image en petits patchs traités comme des tokens.

Les CNN disposent d’un biais inductif utile pour apprendre avec des quantités de données modérées. Les Vision Transformers sont plus flexibles, mais bénéficient généralement de pré-entraînements importants. Dans les projets pratiques, le *transfer learning* permet de partir d’un modèle pré-entraîné, puis de l’adapter à ses propres images.

#### RNN, LSTM et GRU

Un RNN lit une séquence pas à pas et conserve un état caché qui résume ce qu’il a déjà vu. Il peut cependant avoir du mal à conserver une information éloignée dans une longue séquence. Le LSTM ajoute une mémoire contrôlée par des portes : porte d’oubli, porte d’entrée et porte de sortie. Le GRU propose une structure plus simple. Ces architectures restent utiles pour certaines séries temporelles et certains systèmes embarqués, même si les Transformers ont largement pris leur place dans le traitement du langage.

#### Étude de cas : Vision Transformer

Le Vision Transformer, ou ViT, traite une image comme une phrase. L’image est découpée en patchs de seize pixels sur seize pixels. Chaque patch est aplati et transformé en vecteur, comme un token de texte. On ajoute des informations de position, puis on applique un encodeur Transformer.

Pour une image de deux cent vingt-quatre sur deux cent vingt-quatre pixels, avec des patchs de seize sur seize, on obtient quatorze patchs dans chaque direction, donc cent quatre-vingt-seize patchs au total, avant les éventuels tokens spéciaux.

### 8.5. Un premier réseau avec Keras et PyTorch

Le manuel présente un réseau simple de classification binaire. Il comporte une première couche dense de soixante-quatre neurones avec ReLU, une couche Dropout, une deuxième couche dense de trente-deux neurones, puis une sortie avec sigmoïde.

Avec Keras, le cycle est généralement le suivant : définir l’architecture, compiler le modèle en choisissant l’optimiseur, la fonction de perte et les métriques, entraîner le modèle, puis évaluer ses performances.

Le manuel propose également une version PyTorch. Elle rend visibles les opérations d’entraînement : remise à zéro des gradients, calcul de la perte, rétropropagation, limitation éventuelle des gradients et mise à jour des poids.

Attention aux erreurs fréquentes. Il faut passer le modèle en mode évaluation avec `model.eval()` lors de l’inférence. Il ne faut pas appliquer une sigmoïde une seconde fois lorsque la fonction de perte l’intègre déjà, comme `BCEWithLogitsLoss`. Les entrées doivent être normalisées et le taux d’apprentissage doit être raisonnable.

Une bonne pratique consiste à vérifier d’abord que le réseau arrive à apprendre parfaitement un petit lot de données. Si ce test échoue, il faut rechercher un problème dans le code ou dans les données avant de lancer un entraînement complet.

### Synthèse du chapitre 8

Un réseau de neurones empile des transformations et des fonctions non linéaires. La rétropropagation calcule les gradients ; l’optimiseur ajuste les poids. L’initialisation, la normalisation et les connexions résiduelles stabilisent l’apprentissage. Le Dropout, le weight decay, l’augmentation et l’early stopping limitent le surapprentissage.

Les exercices portent sur le calcul du nombre de paramètres d’un réseau, la taille de sortie d’une convolution et l’implémentation d’un MLP avec NumPy. La mini étude de cas concerne la détection de maladies du manioc à partir de quinze mille photos prises au smartphone. Il faut choisir une architecture, une stratégie d’augmentation, un protocole de transfert d’apprentissage, des métriques et une méthode de compression pour les téléphones d’entrée de gamme.

---

# Partie III – IA moderne et mise en production

Nous entrons dans la troisième partie du cours. Nous allons étudier les grands modèles de langage, les prompts, les agents, la recherche documentaire augmentée, le fine-tuning et les pratiques de mise en production. Nous terminerons par l’éthique, des études de cas et des projets complets.

L’objectif n’est plus seulement de savoir entraîner un modèle. Il faut apprendre à concevoir un système d’intelligence artificielle utile, fiable, sécurisé, documenté et adapté à son contexte.

## Chapitre 9 – IA générative et grands modèles de langage

Un grand modèle de langage, ou LLM, est un modèle entraîné sur de très grandes quantités de texte afin de produire ou transformer du langage. Pour comprendre son fonctionnement, il faut étudier les tokens, les embeddings, l’architecture Transformer et le cycle de vie de ces modèles.

Les anciens réseaux récurrents lisaient le texte mot après mot. Ils pouvaient perdre progressivement des informations anciennes et leur traitement était difficile à paralléliser. En deux mille dix-sept, l’architecture Transformer a introduit un mécanisme d’attention permettant à chaque élément d’une séquence de prendre en compte les autres éléments. Cela a facilité l’entraînement parallèle et la prise en compte de dépendances longues.

### 9.1. Les tokens : les briques du langage

Un modèle ne reçoit pas directement les mots comme un humain. Le texte est d’abord découpé en unités appelées tokens. Un token peut correspondre à un mot, à une partie de mot, à un caractère ou à un groupe de caractères.

La tokenisation par mots produit un vocabulaire très grand et gère mal les mots inconnus. La tokenisation par caractères produit des séquences très longues. Les méthodes par sous-mots, comme BPE, WordPiece et SentencePiece, cherchent un compromis.

Avec Byte-Pair Encoding, on commence par des unités élémentaires, puis on fusionne progressivement les paires de symboles les plus fréquentes jusqu’à obtenir le vocabulaire souhaité.

Un point important concerne les langues peu représentées dans les données d’entraînement des tokenizers. Le manuel souligne qu’une phrase en malagasy peut nécessiter deux à trois fois plus de tokens que son équivalent anglais, selon le tokenizer et la phrase considérée. Cela peut augmenter le coût, ralentir le traitement et réduire la quantité d’informations qui tient dans la fenêtre de contexte. Il faut donc tester les modèles avec de véritables textes français et malagasy, et ne pas supposer que les performances sont identiques dans toutes les langues.

Après la tokenisation, chaque token est transformé en vecteur dense : c’est son embedding. Les mots ou unités de sens proches peuvent avoir des vecteurs proches dans cet espace.

### 9.2. Le Transformer et le mécanisme d’attention

L’attention permet au modèle de pondérer les informations importantes dans une séquence.

Imaginez une bibliothèque. Chaque mot pose une question : « quels autres mots me concernent ? ». Il possède aussi une étiquette qui décrit ce qu’il peut apporter, ainsi qu’un contenu. Dans la phrase « Le zébu a traversé la route car il était effrayé », le mot « il » doit retrouver l’élément auquel il se rapporte. Le mécanisme d’attention lui permet de donner davantage de poids au mot « zébu ».

Techniquement, les embeddings sont transformés en trois matrices : Query, Key et Value, que l’on peut traduire par requête, clé et valeur. Les produits entre requêtes et clés mesurent les affinités. On divise ces scores par la racine carrée de la dimension des clés, puis on applique softmax pour obtenir des poids. Enfin, ces poids servent à calculer une combinaison des valeurs.

La division par la racine carrée de la dimension évite que les scores deviennent trop grands et que softmax sature. Le masque causal, dans un modèle génératif, empêche un token de regarder les tokens futurs. Le modèle ne peut donc utiliser que le contexte déjà disponible.

La multi-head attention exécute plusieurs mécanismes d’attention en parallèle. Certaines têtes peuvent apprendre des relations syntaxiques, d’autres des relations entre pronoms et noms, ou encore des dépendances de position.

Un bloc Transformer combine généralement l’attention, un réseau de neurones, des connexions résiduelles et une normalisation. Plusieurs blocs sont empilés pour former le modèle.

Il existe trois grandes familles. Les encodeurs, comme BERT, utilisent une attention bidirectionnelle et sont adaptés à la classification, aux embeddings et à la recherche. Les décodeurs, comme GPT et les modèles de génération, utilisent une attention causale pour prédire le token suivant. Les architectures encodeur-décodeur, comme T5 ou BART, sont adaptées à des tâches de transformation telles que la traduction ou le résumé.

La fenêtre de contexte correspond au nombre maximal de tokens que le modèle peut prendre en compte simultanément. Une fenêtre très longue ne garantit pas que toutes les informations seront utilisées correctement. Le phénomène appelé *Lost in the Middle* indique que certaines informations placées au milieu d’un long contexte peuvent être moins bien exploitées. Il est donc utile de placer les informations essentielles au début ou à la fin du prompt.

### 9.3. Comment le modèle choisit-il le token suivant ?

À chaque étape, le modèle produit des scores transformés en probabilités. La température contrôle le degré d’aléatoire. Lorsque la température tend vers zéro, le modèle privilégie le token le plus probable. Une température plus élevée rend la génération plus variée.

Les méthodes top-k et top-p limitent les tokens parmi lesquels le modèle peut choisir. Pour du code ou des réponses factuelles, une température basse est souvent préférable.

Le cycle de vie d’un LLM comporte plusieurs étapes. Le pré-entraînement apprend à prédire le token suivant sur de très grandes quantités de texte. Le fine-tuning supervisé ajuste ensuite le modèle à partir d’exemples de consignes et de réponses. L’alignement par préférences, par exemple RLHF ou DPO, vise à rendre les réponses plus conformes aux attentes humaines. La distillation permet enfin de transférer une partie des capacités d’un grand modèle vers un modèle plus petit.

Dans le RLHF, des évaluateurs humains comparent des réponses. Ces préférences servent à entraîner un modèle de récompense, puis à ajuster le modèle de langage. DPO apprend directement à partir de paires de réponses préférées et rejetées, sans passer par un modèle de récompense distinct.

### 9.4. Les hallucinations et le paysage des modèles

Un LLM optimise la plausibilité de la suite de texte, pas la vérité de chaque affirmation. Lorsqu’il ne dispose pas de l’information nécessaire, il peut produire une réponse vraisemblable mais fausse : c’est une hallucination.

Pour réduire ce risque, on peut fournir des sources, demander des citations vérifiables, utiliser un système RAG, faire appel à des outils de vérification et autoriser explicitement le modèle à dire qu’il ne sait pas.

Le manuel présente un paysage indicatif des modèles en deux mille vingt-six : GPT, Claude, Gemini, Llama, Mistral, Qwen et DeepSeek. Les familles diffèrent par leurs capacités, leurs licences, leur multimodalité, leur contexte et leurs possibilités d’hébergement. Les noms et versions évoluent rapidement. Il faut donc comparer les modèles sur ses propres tâches, et vérifier la documentation et les licences avant de choisir.

Les critères de sélection comprennent la qualité sur la tâche réelle, le coût par million de tokens, la latence, la taille de la fenêtre de contexte, la confidentialité, la licence, le support du français et du malagasy, ainsi que les possibilités d’intégration avec des outils.

### Synthèse du chapitre 9

Le parcours général est le suivant : le texte est découpé en tokens, transformé en embeddings, enrichi d’informations de position, puis traité par des blocs Transformer. Le modèle produit une distribution de probabilités sur le prochain token. Le pré-entraînement est suivi d’un ajustement supervisé et d’un alignement.

Retenez également les limites : coût de calcul, fenêtre de contexte, hallucinations et inégalités de performance entre langues. Les exercices vous invitent à comparer la tokenisation d’une phrase française et de sa version malagasy, à implémenter une attention simplifiée en NumPy et à construire un mini-GPT à partir d’un corpus de proverbes malagasy, sous réserve de vérifier les droits d’utilisation.

La mini étude de cas concerne un assistant d’information agricole par SMS, avec des messages courts, un réseau limité et des questions en malagasy dialectal. Il faut réfléchir au choix du modèle, à la tokenisation et à la prévention des hallucinations sur des sujets sensibles comme les doses de pesticides.

---

## Chapitre 10 – Prompt Engineering

Le *prompt engineering* consiste à formuler des instructions claires et structurées pour guider un modèle de langage. Un LLM est conditionné par ce qu’il reçoit. Modifier la consigne peut modifier la réponse. Le prompt est donc une manière d’adapter un modèle sans modifier ses paramètres.

Imaginez que vous confiez une mission à un stagiaire compétent, mais qui ne connaît pas votre organisation. Si vous lui donnez une consigne vague, il devra deviner vos attentes. Si vous précisez son rôle, le contexte, la tâche, les contraintes et le format attendu, vous augmentez ses chances de produire un résultat utile.

### 10.1. L’anatomie d’un bon prompt

Un prompt professionnel comprend plusieurs éléments.

Le rôle indique la posture attendue : par exemple, « tu es un analyste de données expérimenté ».

Le contexte apporte les informations nécessaires : un extrait de contrat, un tableau de ventes ou un document administratif.

La tâche précise le travail à effectuer : résumer, classer, comparer ou extraire des informations.

Les contraintes définissent le ton, la longueur, la langue ou les limites à respecter.

Le format de sortie indique si l’on attend un texte, une liste, un tableau ou un objet JSON.

Enfin, les exemples peuvent guider le modèle. Cette technique est appelée *few-shot prompting*.

### 10.2. Les principales techniques

En *zero-shot*, le modèle reçoit une consigne sans exemple. En *few-shot*, il reçoit quelques exemples d’entrées et de sorties. Le *chain-of-thought* consiste à demander ou à utiliser une décomposition en étapes pour les tâches complexes. La *self-consistency* compare plusieurs générations et recherche une réponse cohérente. ReAct alterne raisonnement, action et observation, notamment pour les agents outillés.

Les exemples du prompt permettent un apprentissage en contexte : le modèle s’adapte à la consigne sans modifier ses poids. Pour certaines tâches, les étapes intermédiaires aident à organiser le travail. Toutefois, les modèles de raisonnement récents intègrent déjà des mécanismes spécialisés ; demander systématiquement une longue explication n’améliore donc pas nécessairement le résultat.

Le manuel propose un modèle de prompt réutilisable. On définit le rôle, le contexte, la tâche, le format de sortie et les contraintes. Une contrainte particulièrement utile consiste à demander au modèle d’écrire « donnée insuffisante » lorsqu’une information manque, plutôt que de l’inventer.

### 10.3. Réduire les hallucinations par le prompt

Pour limiter les réponses inventées, fournissez les documents sources et demandez au modèle de répondre uniquement à partir de ces documents. Exigez des citations vérifiables. Autorisez explicitement l’abstention lorsque la réponse ne figure pas dans les sources. Pour les tâches factuelles, une température plus basse peut aussi être utile.

Mais un prompt ne garantit jamais à lui seul l’exactitude. Les sources et les citations doivent être vérifiées.

### 10.4. Sorties structurées, function calling et MCP

En production, un texte libre est parfois difficile à exploiter. On peut demander une sortie JSON conforme à un schéma, puis la valider avec Pydantic en Python ou Zod en TypeScript.

Le manuel illustre cela avec une classe de données appelée `Avis`, contenant un sentiment, un produit et une note. Le schéma vérifie que les champs respectent les types attendus.

Le *function calling* permet au modèle de proposer un appel d’outil sous une forme structurée. Par exemple, l’application décrit une fonction de consultation de solde. Le modèle décide si elle est nécessaire et fournit les arguments. C’est ensuite le programme qui exécute réellement la fonction, vérifie les permissions et renvoie le résultat au modèle.

Le Model Context Protocol, ou MCP, est un protocole ouvert qui standardise la connexion entre les applications d’IA et des sources d’outils ou de données. On peut le comparer à un connecteur standardisé, comme l’USB-C pour les périphériques.

### 10.5. Chaînes de prompts et sécurité

Plutôt qu’un seul prompt géant, on peut organiser plusieurs étapes simples : extraire des informations, classer les éléments, rédiger une réponse, puis vérifier le résultat. Chaque étape est testable et peut utiliser un modèle différent.

La sécurité est essentielle. Une injection de prompt se produit lorsqu’un texte malveillant tente de modifier les instructions du modèle. Elle peut être directe, lorsque l’utilisateur tente de contourner les règles, ou indirecte, lorsque l’instruction est cachée dans une page web, un PDF ou un courriel.

Une autre attaque cherche à faire sortir des informations sensibles, par exemple en demandant au modèle de les encoder dans une URL. Aucune technique de prompt ne supprime totalement ce risque. La défense doit être architecturale : séparer les données des instructions, limiter les permissions, valider les sorties, journaliser les actions et demander une confirmation humaine pour les opérations sensibles comme un paiement, un envoi ou une suppression.

### 10.6. Évaluer ses prompts

Un prompt doit être traité comme du code : il faut le versionner et le tester. Constituez un jeu de cas représentatifs, avec les réponses attendues. Mesurez l’exactitude, le respect du format, le taux d’hallucination, le coût en tokens et la latence. Répétez les tests après chaque modification du prompt ou du modèle.

Les applications possibles comprennent l’extraction d’informations de factures, la classification de réclamations, la génération de QCM, l’assistance à la rédaction administrative et le tri d’alertes de cybersécurité.

### Synthèse du chapitre 10

Un bon prompt précise le rôle, le contexte, la tâche, les contraintes, le format et, si nécessaire, des exemples. Les techniques zero-shot et few-shot guident le modèle. Les sorties structurées facilitent l’intégration dans une application. Le function calling et MCP connectent les modèles à des outils. Les chaînes de prompts rendent les traitements plus faciles à tester. Enfin, la sécurité exige des permissions limitées et une validation humaine pour les actions sensibles.

Les exercices consistent à transformer une consigne vague en prompt professionnel, à extraire les champs de factures en JSON validé, puis à comparer plusieurs techniques sur un banc de test. La mini étude de cas porte sur un chatbot bancaire capable de lire des courriels et de consulter un solde. Il faut identifier les injections possibles et concevoir les protections nécessaires.

---

## Chapitre 11 – Agents IA

Un chatbot répond à une question. Un agent IA peut agir pour accomplir une mission. Il peut rechercher une information, vérifier un résultat, effectuer un calcul, consulter une base de données ou préparer un rapport.

L’agent place généralement un modèle de langage dans une boucle : il observe une situation, raisonne, choisit une action, reçoit le résultat de cette action, puis décide de la suite.

Imaginez un stagiaire à qui l’on confie une mission. Le chatbot est un expert auquel on pose une question. L’agent est un stagiaire qui dispose d’un téléphone, d’un ordinateur et d’outils. Il peut chercher sur le web, consulter un tableur, appeler une API et revenir avec un résultat. Plus il possède d’outils, plus il peut être utile, mais plus il faut encadrer son autonomie.

### 11.1. Les composants d’un agent

Un agent moderne comprend généralement un modèle, des outils, une mémoire, un mécanisme de planification et des garde-fous.

Le modèle joue le rôle de cerveau : il interprète l’objectif et choisit l’action suivante. Les outils lui permettent d’agir : recherche web, requête SQL, calculatrice, API ou code Python. La mémoire à court terme conserve l’historique de la tâche en cours. La mémoire à long terme permet de réutiliser des informations entre plusieurs sessions. La planification décompose une mission en étapes. Les garde-fous limitent le nombre d’étapes, les coûts, les permissions et les actions autorisées.

### 11.2. Les patrons de conception

Un workflow fixe suit des étapes prédéfinies. Il est à privilégier lorsque le processus est connu et stable.

Un routeur choisit une branche en fonction de la demande. ReAct alterne raisonnement, action et observation. Le patron *plan-and-execute* demande d’abord un plan, puis exécute les étapes. Le patron de réflexion ou de critique fait intervenir un second passage pour examiner et corriger le résultat. Enfin, une architecture multi-agents répartit le travail entre plusieurs agents spécialisés, par exemple un chercheur, un rédacteur et un vérificateur.

La règle pratique du manuel est simple : commencer par le système le plus simple qui fonctionne. D’abord un prompt, ensuite une chaîne, puis seulement un agent autonome si la tâche le justifie. L’autonomie augmente généralement le coût, la latence et les risques d’erreur.

### 11.3. Frameworks et boucle minimale

Le manuel présente plusieurs outils. LangGraph permet de construire des graphes d’agents avec un état explicite. LlamaIndex Agents facilite l’intégration de la recherche documentaire. CrewAI organise des agents collaboratifs. AutoGen structure les conversations entre agents. L’OpenAI Agents SDK permet de construire des agents avec des outils. MCP fournit un protocole standard pour connecter des outils à différents agents.

Dans l’exemple de code, l’agent reçoit un objectif et un nombre maximal d’étapes. À chaque itération, le modèle choisit soit de répondre directement, soit d’appeler un outil. Le programme exécute l’outil, ajoute le résultat à l’historique et recommence. Si la limite est atteinte, l’agent s’arrête.

Cet exemple est un pseudo-code pédagogique : certaines fonctions ne sont pas définies et doivent être adaptées à une API réelle. Le manuel signale aussi que `eval` est dangereux en production. Il faut utiliser un analyseur sécurisé ou un outil isolé.

### 11.4. Limites et risques

Les erreurs peuvent s’accumuler. Si chaque étape réussit avec une probabilité de quatre-vingt-quinze pour cent, une tâche de dix étapes n’a qu’environ soixante pour cent de chances de réussir entièrement, si l’on suppose les étapes indépendantes.

Un agent peut entrer dans une boucle, consommer trop de tokens ou multiplier les appels payants. Il peut aussi être manipulé par une injection indirecte lorsqu’il lit des pages web ou des documents. Enfin, certaines actions sont irréversibles : paiement, suppression de fichier ou envoi de message.

Les bonnes pratiques comprennent le moindre privilège, des outils en lecture seule par défaut, un bac à sable pour le code, une limite d’étapes et de budget, une journalisation complète et une validation humaine avant les actions sensibles.

### 11.5. Étude de cas : de Copilot à l’agent

Le manuel présente l’évolution de GitHub Copilot : d’abord outil de complétion de code, puis assistant conversationnel, puis agent capable de lire un dépôt, d’exécuter des commandes et de proposer des modifications.

On retrouve la boucle observation, raisonnement et action. L’agent lit les fichiers, décide d’une modification, exécute une commande ou un test, puis observe le résultat. Une validation humaine avant fusion, des permissions limitées et un environnement isolé restent nécessaires.

### Synthèse du chapitre 11

Un agent combine un modèle de langage, des outils, une mémoire et une boucle de décision. Il faut réserver l’autonomie aux tâches qui en ont réellement besoin. Les permissions doivent être limitées, les budgets contrôlés et les actions sensibles soumises à une validation humaine.

Les exercices demandent de décrire deux outils en JSON Schema, d’implémenter une boucle d’agent avec une limite d’étapes et d’évaluer un agent sur vingt tâches. La mini étude de cas concerne un agent d’assistance aux inscriptions universitaires, qui répond aux étudiants, consulte le statut des dossiers et peut réserver un rendez-vous. Il faut définir les outils, les permissions, les validations humaines et les métriques.

---

## Chapitre 12 – Retrieval-Augmented Generation, ou RAG

Le RAG signifie *Retrieval-Augmented Generation*, ou génération augmentée par récupération d’informations. Il associe une recherche documentaire à un modèle génératif.

Un LLM possède trois limites importantes : ses connaissances peuvent être anciennes, il ne connaît pas automatiquement les documents internes d’une organisation et il peut halluciner lorsqu’il manque d’informations. Réentraîner le modèle à chaque mise à jour documentaire serait coûteux.

Le RAG sépare donc la mémoire documentaire et la génération. Avant de répondre, le système recherche des passages pertinents dans une base de documents, puis transmet ces passages au modèle.

Imaginez un examen à livre ouvert. Sans RAG, l’étudiant doit répondre uniquement de mémoire. Avec RAG, un bibliothécaire lui apporte les pages pertinentes et l’étudiant construit sa réponse à partir de ces sources.

### 12.1. Le pipeline RAG en cinq étapes

Première étape : l’ingestion. Le système collecte des documents provenant de PDF, de pages HTML, de bases de données ou d’autres sources.

Deuxième étape : le *chunking*. Les documents sont découpés en morceaux, ou chunks. Le manuel donne une plage indicative de deux cents à huit cents tokens.

Troisième étape : l’embedding. Chaque morceau est transformé en vecteur numérique.

Quatrième étape : l’indexation. Les vecteurs et leurs métadonnées sont stockés dans une base adaptée, par exemple Qdrant, Pinecone ou pgvector.

Cinquième étape : la génération. Lorsqu’un utilisateur pose une question, le système recherche les meilleurs morceaux, les ajoute au prompt et demande au LLM de formuler une réponse fondée sur ces sources.

La recherche utilise souvent la similarité cosinus entre le vecteur de la question et les vecteurs des documents. Pour éviter de comparer un vecteur à des millions d’autres un par un, des index de recherche approximative, comme HNSW ou IVF, accélèrent la recherche.

### 12.2. Les stratégies de découpage

Le chunking à taille fixe découpe le texte en morceaux de longueur définie, avec éventuellement un chevauchement. C’est une méthode simple pour commencer.

Le découpage récursif ou structurel respecte les titres, les paragraphes et les phrases. Il convient aux cours, règlements et documents structurés.

Le découpage sémantique coupe lorsque le sens change. La méthode parent-enfant indexe de petits morceaux mais peut renvoyer un passage parent plus complet. L’enrichissement contextuel ajoute un résumé du document à chaque morceau. Pour les tableaux et les images, une extraction spécifique peut être nécessaire.

Une erreur de lecture du PDF peut ruiner le système : colonnes mélangées, tableaux cassés, en-têtes répétés ou texte manquant. Il faut inspecter visuellement les chunks avant d’optimiser les modèles.

### 12.3. Recherche hybride et reranking

Les embeddings capturent le sens, mais peuvent manquer des correspondances exactes comme un numéro d’article de loi, un code produit ou un nom propre. La recherche lexicale BM25 retrouve plus facilement ces termes exacts, mais comprend moins bien les paraphrases.

La recherche hybride combine les deux approches. Le manuel présente la fusion des classements par Reciprocal Rank Fusion.

Ensuite, un *reranker* peut réordonner les résultats. Un bi-encoder encode séparément la question et le document : il est rapide, mais approximatif. Un cross-encoder examine la paire question-document ensemble : il est plus précis, mais plus coûteux. Une stratégie courante consiste à récupérer cinquante candidats avec la recherche hybride, puis à les réordonner pour ne transmettre que les cinq meilleurs au LLM.

### 12.4. Les bases vectorielles et les décisions de conception

Le manuel présente plusieurs solutions. pgvector ajoute la recherche vectorielle à PostgreSQL. Qdrant est une base dédiée open source avec des filtres riches. Weaviate et Milvus ciblent des usages à grande échelle. Pinecone est une solution managée. FAISS est une bibliothèque de recherche locale. Chroma est souvent utilisée pour les prototypes et les notebooks.

Les décisions à prendre comprennent la taille des chunks, le chevauchement, le modèle d’embedding, le nombre de résultats à récupérer, l’utilisation d’un reranker, le choix entre recherche dense, BM25 ou hybride, ainsi que les filtres de métadonnées et de permissions.

Pour un corpus en français et en malagasy, le manuel recommande de tester des embeddings multilingues comme BGE-M3 ou multilingual-e5 sur de vraies questions locales. Les classements publics ne garantissent pas une bonne qualité dans toutes les langues.

### 12.5. Évaluer un RAG

Il faut évaluer séparément la recherche et la génération.

La *context precision* mesure la pertinence des passages retrouvés. La *context recall* mesure si les passages utiles ont bien été récupérés. La *faithfulness* vérifie si la réponse est ancrée dans les documents. L’*answer relevance* vérifie si la réponse répond réellement à la question. Recall@K, MRR et nDCG évaluent le classement des résultats. Il faut également mesurer la latence et le coût.

Le manuel recommande de constituer un jeu de cinquante à trois cents questions réelles, avec leurs réponses et les passages sources. Les outils Ragas, TruLens et DeepEval peuvent aider à l’évaluation. Une mauvaise réponse peut venir d’une mauvaise recherche plutôt que du LLM lui-même : il faut donc diagnostiquer les deux séparément.

Pour optimiser le système, on peut mettre en cache les embeddings et les réponses fréquentes, réduire la taille des vecteurs, filtrer par métadonnées, compresser le contexte et adapter le modèle d’embedding aux paires question-passage. Les droits d’accès doivent être respectés : un utilisateur ne doit jamais retrouver un document qu’il n’est pas autorisé à consulter.

### 12.6. RAG, fine-tuning et long contexte

Le RAG convient aux connaissances qui doivent être mises à jour et citées. Il suffit de réindexer les documents. Le fine-tuning modifie plutôt le comportement, le style ou les compétences du modèle ; il ne garantit pas des connaissances factuelles à jour. Le long contexte permet de fournir directement beaucoup d’informations, mais il peut être coûteux et reste limité par la fenêtre de contexte.

Les applications possibles comprennent un assistant juridique sur le Code du travail malgache, un chatbot sur les règlements universitaires, un assistant technique fondé sur des manuels d’équipements ou un outil d’aide aux soignants basé sur des protocoles nationaux.

### Synthèse du chapitre 12

La qualité d’un RAG dépend du parsing, du découpage, des embeddings, de la recherche, du reranking, des filtres de sécurité et de la génération. Il faut exiger des citations et évaluer séparément le retriever et le LLM.

Les exercices consistent à découper un cours en chunks, à comparer recherche dense, BM25 et recherche hybride, puis à ajouter un reranker. La mini étude de cas porte sur un chatbot du ministère de la Santé, alimenté par quatre cents PDF de protocoles en français et quelques documents en malagasy. Il faut concevoir l’ingestion, les mises à jour, la recherche et l’évaluation avec des professionnels de santé.

---

## Chapitre 13 – Fine-Tuning

Le fine-tuning consiste à poursuivre l’entraînement d’un modèle pré-entraîné sur des exemples ciblés afin de l’adapter à une tâche ou à un domaine.

Imaginez un médecin généraliste qui se spécialise. Il ne recommence pas ses études depuis le début : il conserve ses connaissances et acquiert une spécialité. Le fine-tuning suit cette logique.

Réentraîner tous les paramètres d’un très grand modèle peut demander une mémoire GPU considérable. Les méthodes PEFT, ou *Parameter-Efficient Fine-Tuning*, cherchent à adapter le modèle en ne modifiant qu’une petite partie de ses paramètres.

### 13.1. Quand faut-il fine-tuner ?

Pour adapter le comportement ou le style, commencez par le prompt engineering. Pour donner accès à une base de connaissances, préférez le RAG. Pour imposer un format structuré, utilisez un prompt et une validation avec un outil comme Pydantic. Pour un vocabulaire métier très spécialisé ou une langue peu représentée, un fine-tuning peut être envisagé si les données sont suffisantes et de qualité.

Une erreur fréquente consiste à fine-tuner un modèle simplement pour lui apprendre des faits qui changent régulièrement. Pour ce besoin, le RAG est souvent plus fiable, moins coûteux et plus facile à tracer.

### 13.2. LoRA et QLoRA

LoRA repose sur l’hypothèse que l’adaptation d’une matrice de poids peut être représentée par une mise à jour de faible rang. Au lieu de modifier toute la matrice initiale, on ajoute deux petites matrices, appelées A et B. Le modèle de base reste gelé ; seules ces petites matrices sont entraînées.

Le manuel donne un exemple avec une matrice de dimension quatre mille quatre-vingt-seize par quatre mille quatre-vingt-seize et un rang de seize. Au lieu d’entraîner plus de seize millions de paramètres pour cette matrice, LoRA n’en entraîne qu’environ cent trente et un mille. Cela représente environ cent vingt-huit fois moins de paramètres à ajuster.

QLoRA ajoute la quantification du modèle de base en quatre bits, tout en entraînant les adaptateurs LoRA. Cette approche réduit la mémoire nécessaire et rend possible l’adaptation de grands modèles sur du matériel plus limité.

Le fine-tuning complet entraîne tous les paramètres : il peut offrir une grande capacité d’adaptation, mais demande beaucoup de mémoire. LoRA n’entraîne qu’une petite fraction des paramètres. QLoRA réduit davantage la mémoire grâce à la quantification. Les adapters et le prefix tuning constituent d’autres méthodes légères.

### 13.3. La qualité du dataset

La qualité des données est souvent plus importante que leur quantité. Cinq cents exemples propres et diversifiés peuvent être plus utiles que cinquante mille exemples bruités.

Le jeu de données doit couvrir les cas d’usage réels, respecter un format cohérent, être dédoublonné et ne pas contenir de données personnelles inutiles. Il faut séparer les exemples d’entraînement et d’évaluation. Aucun exemple d’évaluation ne doit se retrouver dans l’entraînement.

Les données synthétiques produites par un grand modèle peuvent être utiles, mais elles doivent être vérifiées par des humains et leur licence doit être examinée.

### 13.4. Alignement, distillation et bonnes pratiques

Le SFT, ou *Supervised Fine-Tuning*, entraîne le modèle à partir de paires instruction-réponse idéale.

DPO et ORPO utilisent des paires de réponses préférées et rejetées afin d’apprendre le comportement souhaité.

La distillation consiste à entraîner un petit modèle, appelé élève, pour imiter les sorties ou les distributions de probabilité d’un grand modèle, appelé professeur. Cela peut réduire le coût et la latence.

La quantification à l’inférence, par exemple en quatre ou huit bits, permet aussi de servir un modèle sur un matériel plus modeste.

Un fine-tuning trop intensif sur une tâche étroite peut dégrader les capacités générales du modèle. Il faut donc utiliser un taux d’apprentissage faible, limiter le nombre d’époques, mélanger éventuellement des données générales, surveiller la validation et comparer systématiquement le résultat au modèle de base correctement guidé.

### Étude de cas : InstructGPT

Le manuel présente InstructGPT comme un exemple montrant qu’un modèle plus petit, ajusté avec des démonstrations et des préférences humaines, peut être jugé meilleur qu’un modèle beaucoup plus grand pour suivre des instructions.

La taille seule ne garantit donc pas la qualité. Les données, l’alignement et l’évaluation comptent également.

### Synthèse du chapitre 13

La stratégie recommandée est progressive : prompt d’abord, RAG ensuite, fine-tuning lorsque le besoin le justifie. LoRA adapte le modèle avec des matrices de faible rang. QLoRA ajoute la quantification. La qualité du dataset reste déterminante. DPO aligne les réponses sur des préférences et la distillation réduit les coûts.

Les exercices portent sur le calcul du nombre de paramètres LoRA, la préparation d’un dataset d’instructions en JSONL et l’adaptation d’un petit modèle avec QLoRA sur Google Colab. La mini étude de cas concerne un assistant de correction de copies. Il faut choisir entre prompt, RAG et fine-tuning, puis définir les données, les risques de biais et l’évaluation par les enseignants.

---

## Chapitre 14 – MLOps

MLOps désigne l’ensemble des pratiques qui permettent de développer, déployer, surveiller et maintenir des modèles de Machine Learning de manière fiable.

Un notebook qui fonctionne sur l’ordinateur d’un étudiant n’est pas encore un produit. Il faut aussi gérer les données, les versions, les expériences, les tests, le déploiement et le suivi en production.

La différence avec un logiciel classique est importante. Un logiciel peut se dégrader lorsqu’on modifie son code. Un modèle peut se dégrader même si son code ne change pas, simplement parce que les données ou le monde réel évoluent. Un système de Machine Learning doit donc versionner au minimum le code, les données et les modèles.

### 14.1. Le cycle de vie MLOps

Le cycle commence par la collecte et la validation des données. Il se poursuit par le prétraitement, l’entraînement, l’évaluation et l’enregistrement du modèle. Vient ensuite le déploiement, puis le monitoring. Les données et les performances sont surveillées afin de décider s’il faut réentraîner le modèle.

Le manuel distingue trois niveaux de maturité. Au niveau zéro, le processus est manuel : notebooks, déploiement manuel et absence de monitoring. Au niveau un, le pipeline d’entraînement est automatisé et reproductible. Au niveau deux, l’intégration, le déploiement et l’entraînement continus sont accompagnés de tests automatiques.

### 14.2. La stack de référence

Plusieurs outils peuvent intervenir. DVC et LakeFS versionnent les données. MLflow et Weights & Biases suivent les expériences. Airflow, Prefect et Dagster orchestrent les pipelines. Feast et Tecton gèrent les *feature stores*. BentoML, KServe, Triton et Ray Serve servent les modèles. Evidently, Arize et WhyLabs surveillent les performances. Docker et Kubernetes gèrent l’infrastructure. Great Expectations et Pandera valident les données. GitHub Actions et GitLab CI automatisent les tests et le déploiement. Langfuse, LangSmith et vLLM interviennent dans les systèmes LLM.

MLflow enregistre les paramètres, les métriques, les artefacts et la version du code pour chaque expérience. DVC versionne les fichiers de données volumineux à côté de Git. Docker fige l’environnement logiciel dans une image afin que l’application puisse être exécutée de manière reproductible.

Kubernetes orchestre les conteneurs, redémarre les instances défaillantes, répartit la charge et peut ajuster le nombre d’instances selon le trafic. Pour une petite équipe, une solution managée ou serverless peut toutefois être plus simple.

### 14.3. CI/CD et tests de données

Dans un pipeline de Machine Learning, une modification peut déclencher plusieurs étapes : analyse du code, tests unitaires, tests des données, entraînement sur un échantillon, tests du modèle, vérification de la performance minimale, contrôle de l’équité, mesure de la latence, construction de l’image Docker et déploiement progressif.

Les stratégies de déploiement comprennent le mode *shadow*, où le nouveau modèle fonctionne en parallèle sans servir directement les utilisateurs ; le *canary*, où une petite partie du trafic utilise le nouveau modèle ; le test A/B, qui compare l’impact métier ; et le *blue-green*, qui permet une bascule avec possibilité de retour arrière.

Les tests de données vérifient les types, les plages de valeurs, les valeurs manquantes et les catégories autorisées. Par exemple, l’âge doit rester dans une plage définie, le montant doit être positif et le canal doit appartenir à une liste connue.

### 14.4. Data drift, concept drift et label drift

Un modèle peut perdre en performance parce que les données changent. Le *data drift* correspond à un changement dans la distribution des variables d’entrée. Le *concept drift* correspond à un changement dans la relation entre les entrées et la cible. Le *label drift* correspond à un changement dans la distribution de la cible.

On peut les résumer ainsi : le data drift signifie que la distribution de X change ; le concept drift signifie que la relation entre X et Y change ; le label drift signifie que la distribution de Y change.

Le PSI, ou Population Stability Index, compare les proportions observées dans différentes catégories ou intervalles entre les données de référence et les données de production. Le manuel indique une règle usuelle : en dessous de zéro virgule un, la distribution est considérée comme stable ; entre zéro virgule un et zéro virgule vingt-cinq, elle est à surveiller ; au-dessus de zéro virgule vingt-cinq, la dérive est considérée comme significative.

Le test de Kolmogorov-Smirnov compare les distributions. Il faut aussi surveiller les métriques réelles dès que les étiquettes deviennent disponibles.

Les exemples de dérive comprennent la saisonnalité agricole, une nouvelle tarification mobile, une nouvelle technique de fraude, le changement d’appareil d’imagerie dans un hôpital ou une crise qui modifie les comportements.

Une erreur fréquente consiste à surveiller uniquement le processeur, la mémoire et la latence. Un modèle peut répondre très rapidement tout en produisant de mauvaises prédictions. Il faut surveiller le système, les données et les performances métier.

### 14.5. Gouvernance et LLMOps

Chaque modèle devrait être documenté avec une *Model Card*, qui décrit son usage prévu, ses données, ses performances par sous-groupe et ses limites. Chaque jeu de données peut être documenté avec une *Datasheet*. Il faut tracer la provenance des données, le modèle utilisé et les décisions produites, gérer les accès, conserver des journaux et prévoir une procédure de retrait.

Les applications LLM nécessitent des pratiques spécifiques : versionner les prompts, évaluer continuellement les réponses, tracer les tokens, le coût et la latence, mettre en cache les réponses fréquentes, surveiller les hallucinations et les injections de prompt, et prévoir un modèle de secours en cas d’indisponibilité d’une API.

### Synthèse du chapitre 14

Le MLOps industrialise le cycle données, entraînement, déploiement, monitoring et réentraînement. MLflow, DVC et Docker améliorent la reproductibilité. Les tests de données et de modèle sécurisent les changements. Le monitoring détecte les dérives. La gouvernance assure la traçabilité et la responsabilité.

Les exercices demandent de calculer un PSI, de suivre plusieurs expériences avec MLflow et de conteneuriser une API FastAPI avec Docker et des tests automatisés. La mini étude de cas concerne un modèle de scoring de crédit dont l’AUC baisse de huit points en six mois après l’arrivée d’une nouvelle offre de mobile money. Il faut diagnostiquer la dérive, organiser le monitoring, décider du réentraînement et préparer la documentation d’audit.

---

## Chapitre 15 – IA responsable, éthique et régulation

L’intelligence artificielle peut améliorer de nombreux services, mais elle peut aussi automatiser et amplifier des inégalités. Un modèle apprend à partir des données qu’on lui fournit. Si ces données reflètent des discriminations ou ne représentent pas certaines populations, le système peut reproduire ces problèmes à grande échelle.

Le manuel cite plusieurs exemples : un outil de recrutement qui pénalisait des CV féminins, un algorithme de santé qui sous-estimait les besoins de certains patients parce qu’il utilisait les dépenses comme indicateur, et des systèmes de reconnaissance faciale moins précis pour certaines catégories de personnes.

Imaginez un miroir grossissant. Si le miroir contient une tache, il ne la fait pas disparaître : il la projette à grande échelle. Un modèle peut agir de la même manière avec les biais présents dans ses données.

### 15.1. Les sources de biais

Le biais de sélection apparaît lorsque les données ne représentent pas correctement la population. Le biais historique reproduit des inégalités du passé. Le biais d’étiquetage provient d’annotations subjectives. Le biais d’agrégation survient lorsqu’un même modèle est utilisé pour des sous-populations différentes. Le biais de déploiement apparaît lorsque le contexte réel diffère du contexte d’entraînement.

Le biais de mesure apparaît lorsque la variable observée ne représente pas réellement ce que l’on souhaite mesurer. Le manuel donne l’exemple des dépenses de santé, qui ne sont pas nécessairement équivalentes aux besoins de santé. Le biais de langue est également important lorsque les langues locales sont sous-représentées dans les données et les tokenizers.

### 15.2. Mesurer l’équité

Plusieurs critères permettent de comparer les résultats entre groupes.

La parité démographique cherche à obtenir le même taux de décisions positives dans les groupes comparés. L’égalité des chances cherche à obtenir le même taux de vrais positifs. L’*equalized odds* cherche à équilibrer à la fois les taux de vrais positifs et de faux positifs. La calibration par groupe exige qu’un score donné ait le même sens dans les différents groupes.

Il existe cependant des compromis mathématiques. Lorsque les taux de base diffèrent entre groupes, certains critères d’équité ne peuvent pas tous être satisfaits simultanément. Choisir un critère est donc une décision éthique et sociale qui doit être explicitée, justifiée et discutée avec les personnes concernées.

Les interventions peuvent avoir lieu avant l’entraînement, en améliorant la collecte et l’échantillonnage ; pendant l’entraînement, en ajoutant des contraintes ; ou après l’entraînement, en ajustant les seuils lorsque la loi le permet. Des outils comme Fairlearn et AIF360 peuvent aider à mesurer certains écarts.

### 15.3. AI Act, RGPD et contexte africain et malgache

Le manuel présente les quatre niveaux de risque de l’AI Act européen. Les systèmes à risque inacceptable, comme certaines formes de notation sociale, sont interdits. Les systèmes à haut risque, par exemple dans le recrutement, le crédit, la santé ou la biométrie, sont soumis à des exigences renforcées : audit, documentation et supervision humaine. Les systèmes à risque limité, comme certains chatbots ou contenus générés, nécessitent notamment de la transparence. Les systèmes à risque minimal, comme les filtres anti-spam, font l’objet d’obligations spécifiques plus limitées.

Le règlement européen sur l’IA est entré en vigueur en août deux mille vingt-quatre et son application est progressive. Le manuel présente un calendrier indicatif, avec des échéances qui peuvent évoluer. Il faut donc vérifier le calendrier officiel en vigueur avant toute décision de conformité.

Le RGPD encadre le traitement des données personnelles dans son champ d’application. Il prévoit notamment des obligations de base légale, de minimisation, ainsi que des droits d’accès et d’effacement. Son article vingt-deux concerne certaines décisions entièrement automatisées produisant des effets juridiques ou similaires, avec des garanties comme l’intervention humaine et la possibilité de contester la décision.

Le manuel rappelle également le contexte africain et malgache : la loi malgache numéro deux mille quatorze-tire zéro trente-huit sur la protection des données personnelles, la Convention de Malabo, entrée en vigueur en deux mille vingt-trois, la Stratégie continentale de l’Union africaine pour l’intelligence artificielle adoptée en deux mille vingt-quatre, et la recommandation de l’UNESCO sur l’éthique de l’IA.

Les enjeux locaux comprennent la souveraineté des données, la représentation des langues malagasy, la dépendance à des fournisseurs étrangers et les limites d’infrastructure.

### 15.4. Sécurité des systèmes d’IA

Les principales attaques comprennent l’injection de prompt, qui introduit des instructions malveillantes ; l’empoisonnement des données, qui corrompt les exemples d’entraînement ; l’extraction de modèle, qui cherche à reconstituer un modèle par des requêtes ; l’inférence d’appartenance, qui cherche à déterminer si une personne était présente dans les données d’entraînement ; les exemples adversariaux, qui trompent un modèle avec de petites perturbations ; et le jailbreak, qui tente de contourner les règles d’un LLM.

Le manuel présente FGSM, une méthode qui ajoute une petite perturbation dans la direction qui augmente le plus la perte. Une modification presque invisible peut parfois conduire un modèle de vision à mal classer une image.

La confidentialité différentielle vise à limiter ce qu’un résultat permet d’apprendre sur la présence d’une personne dans les données. DP-SGD borne la contribution de chaque exemple au gradient et ajoute du bruit. Il existe un compromis entre confidentialité et précision. Le *federated learning* est une approche complémentaire : les données restent sur les appareils ou dans les établissements, tandis que les mises à jour du modèle sont partagées.

### 15.5. Les pratiques d’IA responsable

Avant le projet, il faut analyser les personnes affectées et les préjudices possibles. Il faut collecter des données représentatives, obtenir les consentements nécessaires et limiter les données au strict nécessaire. Les performances doivent être évaluées par sous-groupes. Les explications doivent être adaptées au public. Une supervision humaine et une voie de recours doivent exister. Il faut documenter les modèles et les jeux de données, organiser des tests de sécurité, surveiller l’équité en production et mesurer l’empreinte énergétique.

### Synthèse du chapitre 15

Les biais peuvent venir des données, de la mesure, de l’étiquetage ou du déploiement. L’équité doit être mesurée avec des critères explicites. La régulation impose des obligations de transparence, de documentation et de supervision selon le contexte. La sécurité doit être intégrée dès la conception, et non ajoutée après le déploiement.

Les exercices consistent à classer plusieurs systèmes selon les niveaux de risque, à comparer des taux d’acceptation et de vrais positifs par groupe, puis à étudier des exemples adversariaux. La mini étude de cas concerne une université qui envisage la reconnaissance faciale pour contrôler l’identité aux examens. Il faut examiner les erreurs possibles selon les groupes, le consentement, la conservation des données, les alternatives et le cadre légal applicable.

---

## Chapitre 16 – Études de cas

Ce chapitre relie les notions du cours à des situations concrètes. L’objectif est d’apprendre à analyser un problème réel avant de choisir un algorithme.

Une bonne étude de cas commence par le problème métier, identifie les données disponibles, les difficultés, le modèle envisageable, les indicateurs de réussite, les contraintes de déploiement et les risques.

### 16.1. Une grille d’analyse en huit questions

Pour cadrer un projet, posez-vous huit questions.

Première question : quel problème veut-on résoudre et quelle décision le système doit-il aider à prendre ?

Deuxième question : quelles personnes ou organisations sont concernées ?

Troisième question : quelles données sont nécessaires et sont-elles réellement disponibles ?

Quatrième question : quelles difficultés les données présentent-elles, comme le déséquilibre, les valeurs manquantes ou les étiquettes tardives ?

Cinquième question : quelle baseline et quel modèle avancé faut-il comparer ?

Sixième question : quelles métriques techniques et métier permettront d’évaluer le système ?

Septième question : comment le système sera-t-il déployé, surveillé et maintenu ?

Huitième question : quels sont les risques, les limites et les protections nécessaires ?

Cette grille évite de commencer directement par le choix d’un algorithme. Il faut d’abord comprendre la décision que le système doit améliorer.

### 16.2. Fil rouge : détection de fraude bancaire

Le manuel prend l’exemple de transactions bancaires en temps réel. Le défi principal est le fort déséquilibre : les fraudes représentent parfois moins de zéro virgule un pour cent des transactions.

Un système envisageable combine XGBoost, des règles expertes et des caractéristiques de graphe. Il doit respecter une contrainte de latence inférieure à cent millisecondes et fournir des explications adaptées au régulateur.

La métrique importante n’est pas nécessairement l’accuracy. Il faut considérer le coût attendu des faux négatifs et des faux positifs. Un faux négatif correspond à une fraude non détectée. Un faux positif correspond à un client honnête bloqué à tort.

Le coût total peut être représenté comme la somme du coût des fraudes manquées et du coût des blocages injustifiés. Le seuil doit être choisi sur l’ensemble de validation en minimisant ce coût, plutôt qu’en maximisant automatiquement le F1.

Les caractéristiques utiles peuvent inclure le nombre de transactions récentes, l’écart par rapport au comportement habituel, la nouveauté du terminal, la distance géographique et les liens avec des comptes déjà frauduleux.

En production, les étiquettes peuvent arriver plusieurs semaines après les transactions. Les fraudeurs adaptent leurs stratégies. Une boucle de rétroaction peut aussi apparaître : les transactions bloquées ne sont jamais confirmées, ce qui peut biaiser les données futures.

### 16.3. Adapter le cas au mobile money à Madagascar

Les cas de fraude peuvent inclure les arnaques par SMS se faisant passer pour l’opérateur, l’échange de carte SIM et les comptes utilisés comme intermédiaires.

Les données nécessaires pourraient comprendre l’historique anonymisé des transferts, les changements de carte SIM, les informations sur les appareils et certaines données de localisation. Le manuel précise qu’aucun jeu de données public local n’a été identifié pour ce cours : l’accès à ces données supposerait un accord avec un opérateur ou une banque et une anonymisation appropriée.

Une approche raisonnable consiste à commencer par des règles métier et une régression logistique comme baseline, puis à tester un gradient boosting sur des variables agrégées. La détection d’anomalies peut compléter le dispositif.

Il faut mesurer l’AUC-PR, le rappel pour un budget d’alertes donné, le coût attendu et le taux de blocages injustifiés par région. Le système doit répondre rapidement, fonctionner avec une connectivité parfois irrégulière et fournir des explications aux agents de contrôle.

### 16.4. AlphaFold : prédire la structure des protéines

Le manuel présente AlphaFold 2 comme une étude de cas scientifique majeure. En deux mille vingt, le système a prédit la structure tridimensionnelle de protéines avec une précision proche des résultats expérimentaux lors de la compétition CASP14. La base AlphaFold DB rassemble plus de deux cents millions de structures prédites.

Le système utilise des structures connues et des alignements de séquences, avec une architecture fondée sur l’attention. Il fournit notamment un score de confiance par résidu, appelé pLDDT.

Trois enseignements sont à retenir : des données expérimentales de qualité sont précieuses, l’évaluation indépendante est essentielle et l’ouverture des résultats peut bénéficier à la communauté scientifique. Une structure prédite reste toutefois une représentation statique ; la dynamique des protéines et leurs interactions demeurent difficiles.

### 16.5. Autres cas d’usage

En santé, un CNN pré-entraîné peut aider à repérer des radiographies suspectes de tuberculose. Il faut privilégier une sensibilité élevée pour ne pas manquer les cas, tout en contrôlant les faux positifs. Un modèle entraîné dans un hôpital peut échouer dans un autre si les appareils diffèrent : il faut donc une validation multi-sites.

En agriculture, des photos de plantes et des données météorologiques peuvent alimenter un système YOLO pour repérer la chenille légionnaire. Le système peut aider à cibler les traitements et réduire l’usage de pesticides. Il faut toutefois vérifier que les photos représentent différentes régions.

En éducation, un modèle peut repérer des signaux de décrochage à partir de la présence, des notes et de la connexion à une plateforme. Il doit déclencher un accompagnement, jamais une sanction automatique. L’interprétabilité et la prévention de la stigmatisation sont essentielles.

### 16.6. Fiches de cadrage pour Madagascar

Le manuel propose quatre pistes adaptées au contexte malgache. Il précise que la disponibilité réelle des données doit être vérifiée avant de lancer les projets.

Première piste : la détection de fraude sur mobile money. Il faut obtenir des données anonymisées, traiter le déséquilibre des classes, gérer les étiquettes tardives et limiter les blocages injustifiés.

Deuxième piste : la reconnaissance de la valeur des billets en ariary. Il s’agit d’identifier la valeur faciale à partir d’une photo, par exemple pour aider des personnes malvoyantes. Les données doivent couvrir les différentes valeurs et séries, le recto et le verso, les conditions d’éclairage, ainsi que les billets neufs et usés. Un réseau léger pré-entraîné, comme MobileNet ou EfficientNet-B0, peut être envisagé. Il faut mesurer le rappel par valeur, la matrice de confusion, la confiance et la capacité à répondre « je ne sais pas ».

Attention : la reconnaissance de la valeur d’un billet et la détection d’un faux billet sont deux problèmes distincts. Le second est plus difficile et plus sensible. Un système qui reconnaît une valeur ne doit pas être présenté comme un détecteur de contrefaçon.

Troisième piste : un assistant administratif ou éducatif bilingue en malagasy et en français. Il faut rassembler des textes officiels et pédagogiques en respectant les droits d’utilisation. La disponibilité de corpus de qualité et de licences claires doit être vérifiée. Un modèle multilingue associé à un RAG peut être préférable à une génération libre. L’évaluation doit être réalisée avec des locuteurs natifs.

Quatrième piste : un assistant documentaire universitaire. Il peut aider les étudiants à retrouver les règlements, calendriers et parcours. Un RAG avec citations convient à l’information réglementaire. Un système de recommandation peut ensuite suggérer des ressources pédagogiques. Il faut respecter les droits d’accès, protéger les résultats scolaires et rappeler que l’assistant n’a pas de valeur réglementaire.

### Synthèse du chapitre 16

Un bon projet commence par la décision métier, puis définit le coût des erreurs, construit une baseline, justifie le modèle et prévoit l’évaluation, le déploiement et le suivi. Les pièges fréquents sont les métriques déconnectées du besoin réel, la latence ignorée et les boucles de rétroaction oubliées.

Les exercices demandent de remplir la grille d’analyse pour un cas choisi, de comparer plusieurs seuils sur un jeu de fraude et d’ajouter des caractéristiques temporelles. La mini étude de cas propose de concevoir un système de prévision de la demande de médicaments pour les centres de santé de base d’une région. Il faut prendre en compte le coût d’une rupture de stock et celui d’un surstock.

---

## Chapitre 17 – Projets complets

Ce dernier chapitre transforme les connaissances du cours en réalisations concrètes. L’objectif est de suivre une méthodologie complète, depuis le cadrage jusqu’au déploiement, et de livrer un rapport, un dépôt Git propre et une démonstration.

Un projet sérieux ne se limite pas à obtenir un score élevé. Il faut comprendre le problème, décrire les données, comparer des modèles, analyser les erreurs, documenter les limites et rendre le travail reproductible.

### 17.1. Projet 1 : détection d’avis toxiques

L’objectif est de classifier des commentaires en deux catégories : toxique ou non toxique. Le jeu de données suggéré est Jigsaw Toxic Comments.

Le projet suit plusieurs étapes : exploration des données, modèle de référence fondé sur TF-IDF et régression logistique, adaptation de DistilBERT, création d’une API avec FastAPI et démonstration avec Streamlit.

Le modèle de référence TF-IDF plus régression logistique est obligatoire. Il faut mesurer l’AUC-PR et le F1 par classe, analyser les biais possibles et vérifier si les commentaires mentionnant certaines identités sont sur-détectés. Le manuel demande également de tester des commentaires en français et en malagasy.

Les livrables sont un notebook, un dépôt Git, un rapport de six pages et une vidéo de démonstration de trois minutes.

### 17.2. Projet 2 : chatbot RAG sur documents internes

L’objectif est de répondre à des questions sur un corpus fourni : statuts, règlements ou supports de cours.

La pile technique proposée comprend LangChain ou LlamaIndex, des embeddings BGE, Qdrant et un LLM au choix.

Il faut constituer un jeu de cinquante questions annotées. Il faut comparer la recherche dense, la recherche hybride et la recherche hybride avec reranker. Les réponses doivent comporter des citations. Il faut également tester cinq tentatives d’injection de prompt et mesurer le coût et la latence.

### 17.3. Projet 3 : système de recommandation

L’objectif est de recommander des films ou des articles. Le jeu MovieLens peut être utilisé pour les films.

Une approche de filtrage collaboratif, par exemple ALS, peut être combinée avec les métadonnées des contenus pour construire un système hybride.

La factorisation de matrice représente chaque utilisateur et chaque objet par un vecteur latent. Le score prédit dépend du produit scalaire entre ces vecteurs. Il faut mesurer Recall@K et nDCG@K, mais également la diversité et la sérendipité des recommandations. Il faut enfin traiter le problème du démarrage à froid, lorsqu’un nouvel utilisateur ou un nouvel objet ne possède pas encore d’historique.

### 17.4. Projet 4 : MLOps de bout en bout

L’objectif est d’industrialiser un modèle de scoring tabulaire.

Le pipeline proposé utilise DVC pour versionner les données, MLflow pour suivre les expériences, Pandera pour tester les données, FastAPI pour exposer le modèle, Docker pour le conteneuriser et GitHub Actions pour l’intégration continue.

Il faut ensuite produire un rapport de dérive avec Evidently, en simulant des données correspondant à une situation six mois plus tard.

Les livrables comprennent un dépôt reproductible, une commande permettant de rejouer le projet, une Model Card et une démonstration de retour arrière.

### 17.5. Projet 5 : vision embarquée pour l’agriculture

L’objectif est de classifier des maladies de feuilles à partir d’un jeu de données comme PlantVillage ou Cassava Leaf Disease.

Le projet peut utiliser le transfer learning avec EfficientNet ou MobileNet, une augmentation de données, une quantification en huit bits et un export vers TFLite ou ONNX.

L’évaluation doit considérer le rappel par classe, la taille du modèle, le temps d’inférence sur téléphone et la robustesse aux changements d’éclairage. Le modèle doit être évalué dans les conditions réelles de son utilisation, et pas seulement sur un ordinateur puissant.

### 17.6. La grille d’évaluation des projets

Le manuel propose une grille de notation. La compréhension du problème et le cadrage métier représentent quinze pour cent. La qualité des données et du prétraitement représente quinze pour cent. Le choix et la justification du modèle représentent vingt pour cent. L’évaluation rigoureuse et l’honnêteté des résultats représentent vingt pour cent. La qualité du code et la reproductibilité représentent quinze pour cent. Enfin, la communication, à travers le rapport, la démonstration et l’oral, représente quinze pour cent.

Le rapport doit présenter le contexte et le problème métier, les données et leurs limites, la méthodologie, les résultats, l’analyse des erreurs, les sous-groupes, le déploiement, le monitoring, les limites et les travaux futurs, puis les références.

Une astuce importante du manuel : l’analyse des erreurs peut être plus instructive qu’un point supplémentaire d’accuracy. Examinez par exemple cinquante erreurs et classez-les par cause : étiquette incorrecte, cas ambigu, donnée manquante ou biais.

Les erreurs fréquentes sont l’absence de baseline, l’utilisation du test pour régler les hyperparamètres, la présentation de résultats sans écart-type, un dépôt impossible à reproduire et une démonstration qui ne fonctionne que sur l’ordinateur de l’étudiant.

### Synthèse du chapitre 17

Un projet complet suit une démarche rigoureuse : cadrage du problème, collecte et exploration des données, baseline, choix du modèle, entraînement, évaluation, analyse des erreurs, déploiement et suivi. Le résultat doit être reproductible et clairement présenté.

Les cinq projets proposés couvrent le traitement du langage, le RAG, la recommandation, le MLOps et la vision par ordinateur embarquée. Ils permettent de mobiliser les notions des dix-sept chapitres dans des contextes variés.

---

# Glossaire – Les termes essentiels du cours

Nous terminons le contenu principal par un glossaire. L’objectif n’est pas de mémoriser mécaniquement une longue liste de mots, mais de savoir reconnaître les termes lorsqu’ils apparaissent dans un article, un code ou un projet.

**Accuracy** : taux de prédictions correctes sur un jeu de test.

**Adam et AdamW** : optimiseurs adaptatifs. Adam combine momentum et adaptation du pas de mise à jour ; AdamW sépare le weight decay.

**Agent IA** : système qui combine un modèle de langage, une mémoire et des outils pour agir dans une boucle.

**Attention** : mécanisme qui pondère l’importance des éléments d’une séquence les uns par rapport aux autres.

**AUC-ROC** : aire sous la courbe ROC ; elle mesure la capacité du modèle à distinguer les classes.

**Backpropagation** : algorithme qui calcule les gradients dans un réseau de neurones.

**Batch** : groupe d’exemples traités ensemble pendant une itération d’entraînement.

**Batch Normalization** : normalisation des activations sur un mini-lot pour stabiliser l’apprentissage.

**Biais statistique** : erreur systématique d’un modèle. **Biais éthique** : discrimination injustifiée introduite par les données ou l’algorithme.

**BM25** : méthode de recherche lexicale fondée sur la fréquence des termes.

**Calibration** : accord entre les probabilités annoncées par un modèle et les fréquences réellement observées.

**CNN** : réseau de neurones convolutif, spécialisé notamment dans le traitement des images.

**Chunking** : découpage d’un document long en morceaux pour l’indexation et la recherche dans un système RAG.

**Classification** : tâche qui consiste à prédire une catégorie parmi un ensemble fini.

**Clustering** : regroupement de données sans étiquettes, selon leur similarité.

**Concept drift** : changement de la relation entre les variables d’entrée et la cible.

**Data drift** : changement de la distribution des variables d’entrée en production.

**Data leakage** : fuite d’une information qui ne serait pas disponible au moment réel de la prédiction, mais qui se retrouve dans l’entraînement ou l’évaluation.

**Descente de gradient** : méthode d’optimisation itérative qui cherche à minimiser une fonction de coût.

**Dropout** : désactivation aléatoire de neurones pendant l’entraînement pour réduire le surapprentissage.

**DPO** : méthode d’alignement qui apprend à partir de paires de réponses préférées et rejetées.

**Early stopping** : arrêt de l’entraînement lorsque la perte de validation commence à remonter.

**Embedding** : représentation vectorielle dense d’un mot, d’une phrase ou d’un autre élément.

**F1-score** : moyenne harmonique de la précision et du rappel.

**Feature** : caractéristique mesurable d’un exemple.

**Fine-tuning** : poursuite de l’entraînement d’un modèle pré-entraîné pour l’adapter à un besoin particulier.

**Function calling** : capacité d’un LLM à produire un appel d’outil structuré.

**GAN** : réseau antagoniste génératif, qui oppose un générateur à un discriminateur.

**Gradient** : vecteur des dérivées partielles d’une fonction ; il indique la direction de plus forte augmentation.

**Gradient boosting** : ensemble d’arbres construit séquentiellement, chaque nouvel arbre corrigeant une partie des erreurs précédentes.

**Hallucination** : réponse d’un LLM factuellement fausse mais formulée avec assurance.

**Hyperparamètre** : réglage choisi avant ou pendant la sélection du modèle, comme le learning rate, le nombre de clusters ou la profondeur d’un arbre.

**Inférence** : utilisation d’un modèle entraîné pour produire une prédiction sur de nouvelles données.

**K-Means** : algorithme de clustering qui partitionne les données en K groupes.

**Label** : réponse attendue associée à un exemple.

**LLM** : grand modèle de langage, entraîné sur de très grandes quantités de texte.

**LoRA** : technique de fine-tuning léger fondée sur des mises à jour de faible rang.

**MAE et RMSE** : respectivement erreur absolue moyenne et racine de l’erreur quadratique moyenne.

**MCP** : Model Context Protocol, protocole standard reliant des applications d’IA à des outils et à des sources de données.

**MLOps** : ensemble des pratiques permettant d’industrialiser le cycle de vie du Machine Learning.

**Neurone** : unité de calcul qui combine des entrées pondérées et applique une fonction d’activation.

**One-hot encoding** : représentation binaire d’une variable catégorielle.

**Overfitting** : situation dans laquelle un modèle mémorise les données d’entraînement au lieu de généraliser.

**PCA** : analyse en composantes principales, méthode de réduction linéaire de dimension.

**Pipeline** : enchaînement reproductible de transformations et d’un modèle.

**Précision** : proportion de vrais positifs parmi les prédictions positives.

**Prompt** : instruction textuelle fournie à un modèle de langage.

**Prompt injection** : tentative d’introduire des instructions malveillantes dans les données lues par un LLM.

**PSI** : Population Stability Index, indicateur de changement dans une distribution.

**QLoRA** : adaptation LoRA appliquée à un modèle de base quantifié en quatre bits.

**Rappel** : proportion de vrais positifs retrouvés parmi tous les positifs réels.

**RAG** : génération augmentée par récupération de documents pertinents.

**Random Forest** : ensemble d’arbres de décision entraînés par bagging et combinés par vote ou moyenne.

**Régression** : tâche qui consiste à prédire une valeur numérique continue.

**Régularisation** : ensemble de méthodes qui limitent la complexité du modèle, par exemple L1, L2 ou Dropout.

**Reranker** : modèle, souvent un cross-encoder, qui réordonne les documents retrouvés par un moteur de recherche.

**ResNet** : réseau de neurones à connexions résiduelles, permettant d’entraîner des architectures très profondes.

**RLHF** : apprentissage par renforcement à partir de retours humains.

**SHAP** : méthode d’explication qui utilise les valeurs de Shapley pour attribuer une contribution aux caractéristiques.

**Softmax** : transformation de scores en distribution de probabilités.

**Sur-apprentissage** : autre nom du phénomène d’overfitting.

**Test set** : ensemble réservé à l’évaluation finale, qui ne doit jamais servir à ajuster le modèle.

**Token** : unité élémentaire de texte manipulée par un modèle de langage.

**Transformer** : architecture de réseau de neurones reposant sur le mécanisme d’attention et utilisée dans les grands modèles de langage modernes.

**Vanishing gradient** : phénomène dans lequel les gradients deviennent trop petits en traversant de nombreuses couches.

**Vector store** : base optimisée pour stocker des vecteurs et effectuer des recherches par similarité.

---

# Bibliographie et ressources complémentaires

Le manuel se termine par une sélection de ressources pour approfondir les notions étudiées. Ces références ne remplacent pas le cours : elles permettent de vérifier les concepts, de découvrir d’autres explications et de pratiquer sur des données réelles.

## Livres de référence

Pour une approche pratique du Machine Learning, le manuel recommande *Hands-On Machine Learning* d’Aurélien Géron.

Pour les fondements théoriques du Deep Learning, on peut consulter *Deep Learning* de Goodfellow, Bengio et Courville.

*Pattern Recognition and Machine Learning* de Christopher Bishop est une référence classique sur la reconnaissance de formes et l’apprentissage statistique.

*The Hundred-Page Machine Learning Book* d’Andriy Burkov propose une synthèse dense des concepts.

*Designing Machine Learning Systems* de Chip Huyen traite de la conception et de l’exploitation des systèmes de Machine Learning.

*Building LLMs for Production* de Louis-François Bouchard et Louie Peters présente des applications de LLM et de RAG.

*The Elements of Statistical Learning* de Hastie, Tibshirani et Friedman approfondit les méthodes statistiques.

*Understanding Deep Learning* de Simon Prince propose une présentation accessible du Deep Learning.

*Mathematics for Machine Learning* de Deisenroth, Faisal et Ong relie les mathématiques aux méthodes d’apprentissage.

*Artificial Intelligence: A Modern Approach* de Russell et Norvig présente les grands domaines de l’intelligence artificielle.

Enfin, *Fairness and Machine Learning* de Barocas, Hardt et Narayanan approfondit les questions d’équité.

## Articles fondateurs

Plusieurs articles ont marqué l’évolution du domaine. Rumelhart et ses collègues ont publié les travaux fondateurs sur la rétropropagation en mille neuf cent quatre-vingt-six. LeCun et ses collègues ont contribué au développement des réseaux convolutifs en mille neuf cent quatre-vingt-dix-huit. Breiman a publié les travaux sur les forêts aléatoires en deux mille un. Krizhevsky et ses collègues ont marqué la vision par ordinateur avec AlexNet en deux mille douze.

Kingma et Ba ont présenté Adam en deux mille quinze. He et ses collègues ont introduit ResNet en deux mille seize. Vaswani et ses collègues ont publié l’architecture Transformer en deux mille dix-sept. Devlin et ses collègues ont présenté BERT en deux mille dix-neuf. Brown et ses collègues ont publié les travaux sur GPT-3 en deux mille vingt. Lewis et ses collègues ont proposé le RAG en deux mille vingt. Hu et ses collègues ont introduit LoRA en deux mille vingt et un. Ouyang et ses collègues ont présenté InstructGPT en deux mille vingt-deux. Rafailov et ses collègues ont proposé DPO en deux mille vingt-trois.

## Cours et MOOC

Pour pratiquer le Deep Learning, le manuel recommande *Practical Deep Learning* de Fast.ai.

La spécialisation Machine Learning d’Andrew Ng, sur Coursera, constitue une autre ressource structurée.

La *Deep Learning Specialization* de DeepLearning.AI approfondit les réseaux de neurones et leurs applications.

Le cours Hugging Face consacré au NLP et aux LLM permet de découvrir les modèles et les outils de traitement du langage.

Les cours Stanford CS224N et CS231N abordent respectivement le traitement automatique du langage et la vision par ordinateur.

Stanford CS229 et MIT 6.S191 proposent également des cours de référence sur le Machine Learning et le Deep Learning.

## Chaînes vidéo recommandées

La chaîne 3Blue1Brown propose des visualisations mathématiques particulièrement utiles pour comprendre les vecteurs, les matrices et les réseaux de neurones.

StatQuest with Josh Starmer explique progressivement les statistiques et les algorithmes de Machine Learning.

Yannic Kilcher présente et commente des articles scientifiques récents.

Andrej Karpathy propose des explications pratiques, notamment pour construire un petit modèle de langage.

Two Minute Papers présente des travaux de recherche sous une forme courte et accessible.

## Ressources vidéo par chapitre

Pour les mathématiques, le manuel recommande la série *Essence of Linear Algebra* de 3Blue1Brown afin de visualiser les vecteurs et les matrices.

Pour le Machine Learning supervisé, les vidéos StatQuest sur les arbres de décision permettent de comprendre leur fonctionnement.

Pour le non supervisé, les explications visuelles de K-Means par StatQuest montrent les étapes de l’algorithme.

Pour le Deep Learning, la série *Neural Networks* de 3Blue1Brown aide à construire l’intuition des réseaux de neurones.

Pour les LLM, le tutoriel *Let’s build GPT from scratch* d’Andrej Karpathy permet de construire un petit modèle de langage.

Pour le Prompt Engineering, la documentation Anthropic présente des principes de conception de prompts.

Pour le RAG, le parcours *RAG From Scratch* de LangChain permet de construire un pipeline minimal.

Pour le MLOps, le cours *Made With ML* propose une vue d’ensemble de l’industrialisation des modèles.

## Datasets pour s’entraîner

UCI Machine Learning Repository propose des jeux de données classiques, notamment tabulaires.

Kaggle met à disposition des jeux de données communautaires et des compétitions.

Hugging Face Datasets rassemble des données de texte, d’image, d’audio et de multimodalité.

OpenML fournit des jeux de données standardisés pour les expérimentations et les comparaisons.

Masakhane propose des ressources de traitement automatique du langage pour les langues africaines.

Cassava Leaf Disease et PlantVillage sont utiles pour les projets de vision agricole.

Zindi propose des compétitions de Data Science centrées sur l’Afrique.

Le manuel mentionne également Hugging Face Papers pour découvrir les articles récents associés à leur code. Il précise que l’ancien site Papers with Code a fermé en juillet deux mille vingt-cinq et qu’une archive publique est disponible sur GitHub.

---

# Conclusion générale du cours

Nous arrivons à la fin de ce cours d’Intelligence Artificielle de Master 1.

Nous avons commencé par les fondements : définir l’intelligence artificielle, comprendre son histoire, distinguer IA, Machine Learning, Deep Learning et IA générative, puis découvrir les mathématiques, Python et la préparation des données.

Nous avons ensuite étudié le cœur du Machine Learning : apprentissage supervisé, apprentissage non supervisé, évaluation, validation, sélection de modèles et Deep Learning.

Enfin, nous avons abordé les technologies modernes : grands modèles de langage, prompt engineering, agents, RAG, fine-tuning, MLOps, éthique, sécurité, régulation et projets complets.

Le fil conducteur de tout le cours est le suivant : un modèle performant n’est pas simplement un modèle qui obtient un bon score. C’est un modèle construit à partir de données pertinentes, évalué avec rigueur, adapté à un besoin réel, explicable dans la mesure nécessaire, sécurisé, documenté et surveillé après son déploiement.

Lorsque vous concevez un projet d’IA, commencez toujours par le problème à résoudre. Vérifiez les données disponibles. Construisez une baseline. Choisissez des métriques adaptées aux conséquences des erreurs. Comparez les modèles honnêtement. Analysez les erreurs. Puis seulement, envisagez le déploiement.

Gardez également à l’esprit qu’une intelligence artificielle n’est pas automatiquement juste, fiable ou adaptée à tous les contextes. Les langues, les infrastructures, les usages et les populations doivent être pris en compte dès la conception.

Votre objectif, en tant qu’étudiants de Master, n’est pas seulement d’utiliser des outils d’intelligence artificielle. Il est de comprendre leur fonctionnement, d’en évaluer les limites et de savoir concevoir des solutions utiles et responsables.

Merci pour votre attention et bon courage dans la réalisation de vos projets.

---

# Fin du script de narration
