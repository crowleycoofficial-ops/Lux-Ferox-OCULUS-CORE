export default {
  "schema": "oculus.sapientia.snapshot.v1",
  "source": {
    "repository": "crowleycoofficial-ops/crowleycoofficial-ops.github.io",
    "commit": "8a28c6f0b5ab774a197e6fef622c1d145994a79d",
    "path": "notes.json",
    "blob": "08a2077d0b311486130416940662efd58ffb1af3"
  },
  "scope": {
    "fr": "Notes de synthèse éditoriale originales, non extraites des ouvrages et sans évaluation par les pairs revendiquée.",
    "en": "Original editorial synthesis notes, not book excerpts and not claimed to be peer reviewed."
  },
  "documents": 44,
  "passages": 132,
  "languageFields": 264,
  "records": [
    {
      "id": "lf-not-009-1",
      "document": "LF-NOT-009",
      "route": "notes/entropie-information",
      "anchor": "part-1",
      "title": {
        "fr": "Définition",
        "en": "Definition"
      },
      "topic": {
        "fr": "Entropie de Shannon et information des agents",
        "en": "Shannon entropy and agent information"
      },
      "text": {
        "fr": "Pour une variable discrète X de probabilités pᵢ, H(X) = −Σ pᵢ log₂(pᵢ), avec 0 log₂ 0 = 0. L’unité est le bit. L’entropie atteint log₂(n) pour n issues équiprobables. Elle décrit une distribution et non la vérité des messages.",
        "en": "For a discrete variable X with probabilities pᵢ, H(X) = −Σ pᵢ log₂(pᵢ), with 0 log₂ 0 = 0. The unit is the bit. Entropy reaches log₂(n) for n equiprobable outcomes. It describes a distribution, not message truth."
      },
      "limits": {
        "fr": "Exemples théoriques, sans mesure de conscience ni résultat expérimental DÆMON.",
        "en": "Theoretical examples, without consciousness measurement or DÆMON experimental results."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Shannon, A Mathematical Theory of Communication (1948), part I",
          "url": "https://doi.org/10.1002/j.1538-7305.1948.tb01338.x"
        }
      ]
    },
    {
      "id": "lf-not-009-2",
      "document": "LF-NOT-009",
      "route": "notes/entropie-information",
      "anchor": "part-2",
      "title": {
        "fr": "Exemple calculé",
        "en": "Worked example"
      },
      "topic": {
        "fr": "Entropie de Shannon et information des agents",
        "en": "Shannon entropy and agent information"
      },
      "text": {
        "fr": "Une variable binaire équilibrée possède H = 1 bit. Pour p = (0,9 ; 0,1), H ≈ 0,469 bit. Une distribution concentrée est moins incertaine ; une prédiction très confiante peut néanmoins être erronée.",
        "en": "A balanced binary variable has H = 1 bit. For p = (0.9, 0.1), H ≈ 0.469 bit. A concentrated distribution has lower uncertainty; a highly confident prediction may still be wrong."
      },
      "limits": {
        "fr": "Exemples théoriques, sans mesure de conscience ni résultat expérimental DÆMON.",
        "en": "Theoretical examples, without consciousness measurement or DÆMON experimental results."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Shannon, A Mathematical Theory of Communication (1948), part I",
          "url": "https://doi.org/10.1002/j.1538-7305.1948.tb01338.x"
        }
      ]
    },
    {
      "id": "lf-not-009-3",
      "document": "LF-NOT-009",
      "route": "notes/entropie-information",
      "anchor": "part-3",
      "title": {
        "fr": "Boucle de rétroaction",
        "en": "Feedback loop"
      },
      "topic": {
        "fr": "Entropie de Shannon et information des agents",
        "en": "Shannon entropy and agent information"
      },
      "text": {
        "fr": "Dans un modèle d’agent, les observations modifient une estimation et les actions modifient potentiellement les observations futures. Une boucle peut être décrite par x(t+1) = F(x(t),u(t),w(t)) et y(t) = G(x(t),v(t)), avec état x, action u, perturbations w et v et observation y. La stabilité dépend des fonctions et des hypothèses, pas seulement de l’entropie.",
        "en": "In an agent model, observations update estimates and actions may change future observations. A loop can be expressed as x(t+1) = F(x(t),u(t),w(t)) and y(t) = G(x(t),v(t)), with state x, action u, disturbances w and v, and observation y. Stability depends on functions and assumptions, not entropy alone."
      },
      "limits": {
        "fr": "Exemples théoriques, sans mesure de conscience ni résultat expérimental DÆMON.",
        "en": "Theoretical examples, without consciousness measurement or DÆMON experimental results."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-013-1",
      "document": "LF-NOT-013",
      "route": "notes/metrologie-incertitudes",
      "anchor": "part-1",
      "title": {
        "fr": "Mesurande et modèle",
        "en": "Measurand and model"
      },
      "topic": {
        "fr": "Métrologie : budget d’incertitude et résultats instrumentaux",
        "en": "Metrology: uncertainty budgets and instrument results"
      },
      "text": {
        "fr": "Le GUM décrit l’expression de l’incertitude associée à un résultat de mesure. Pour y = f(x₁,…,xₙ), une approximation au premier ordre utilise les coefficients de sensibilité ∂f/∂xᵢ. Les évaluations de type A et B désignent des méthodes d’évaluation, non une opposition simple entre erreurs aléatoires et systématiques.",
        "en": "The GUM describes expression of uncertainty associated with a measurement result. For y = f(x₁,…,xₙ), a first-order approximation uses sensitivity coefficients ∂f/∂xᵢ. Type A and B refer to evaluation methods, not a simple division between random and systematic errors."
      },
      "limits": {
        "fr": "Exemple pédagogique de thermométrie, sans estimation de performance ou de trajectoire d’un UAP réel.",
        "en": "Teaching example in thermometry, without estimating performance or trajectories of a real UAP."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "JCGM 100:2008 — Guide to the Expression of Uncertainty in Measurement",
          "url": "https://doi.org/10.59161/JCGM100-2008E"
        }
      ]
    },
    {
      "id": "lf-not-013-2",
      "document": "LF-NOT-013",
      "route": "notes/metrologie-incertitudes",
      "anchor": "part-2",
      "title": {
        "fr": "Exemple calculé",
        "en": "Worked example"
      },
      "topic": {
        "fr": "Métrologie : budget d’incertitude et résultats instrumentaux",
        "en": "Metrology: uncertainty budgets and instrument results"
      },
      "text": {
        "fr": "Pour la différence de deux températures indépendantes avec incertitudes-types de 0,3 K et 0,4 K, l’incertitude-type composée est √(0,3² + 0,4²) = 0,5 K. Une incertitude élargie avec k = 2 vaut 1 K ; la couverture probabiliste dépend des hypothèses de distribution. Une covariance non nulle modifie le calcul.",
        "en": "For the difference between two independent temperatures with standard uncertainties of 0.3 K and 0.4 K, the combined standard uncertainty is √(0.3² + 0.4²) = 0.5 K. Expanded uncertainty with k = 2 is 1 K; probabilistic coverage depends on distributional assumptions. Nonzero covariance changes the calculation."
      },
      "limits": {
        "fr": "Exemple pédagogique de thermométrie, sans estimation de performance ou de trajectoire d’un UAP réel.",
        "en": "Teaching example in thermometry, without estimating performance or trajectories of a real UAP."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "JCGM 100:2008 — Guide to the Expression of Uncertainty in Measurement",
          "url": "https://doi.org/10.59161/JCGM100-2008E"
        }
      ]
    },
    {
      "id": "lf-not-013-3",
      "document": "LF-NOT-013",
      "route": "notes/metrologie-incertitudes",
      "anchor": "part-3",
      "title": {
        "fr": "Traçabilité des résultats",
        "en": "Result traceability"
      },
      "topic": {
        "fr": "Métrologie : budget d’incertitude et résultats instrumentaux",
        "en": "Metrology: uncertainty budgets and instrument results"
      },
      "text": {
        "fr": "Une mesure exploitable doit indiquer l’unité, le mesurande, les conditions, l’étalonnage disponible et la méthode d’évaluation de l’incertitude. Une valeur présentant plusieurs décimales n’est pas nécessairement précise. La publication d’un chiffre seul ne permet pas de reconstituer son budget d’incertitude.",
        "en": "A usable measurement identifies units, measurand, conditions, available calibration and uncertainty evaluation method. A value with multiple decimal places is not necessarily precise. Publishing a number alone does not reconstruct its uncertainty budget."
      },
      "limits": {
        "fr": "Exemple pédagogique de thermométrie, sans estimation de performance ou de trajectoire d’un UAP réel.",
        "en": "Teaching example in thermometry, without estimating performance or trajectories of a real UAP."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-014-1",
      "document": "LF-NOT-014",
      "route": "notes/echantillonnage-repliement",
      "anchor": "part-1",
      "title": {
        "fr": "Le modèle idéal",
        "en": "The ideal model"
      },
      "topic": {
        "fr": "Échantillonnage et repliement spectral",
        "en": "Sampling and aliasing"
      },
      "text": {
        "fr": "L’échantillonnage uniforme d’un signal de bande de base limité à B hertz exige, pour une reconstruction idéale sans ambiguïté, une fréquence d’échantillonnage supérieure à 2B. Les signaux réels et les filtres non idéaux exigent une marge ; la fréquence de Nyquist est fₛ/2.",
        "en": "Uniform sampling of a baseband signal limited to B hertz requires a sampling frequency above 2B for unambiguous ideal reconstruction. Real signals and nonideal filters require margin; the Nyquist frequency is fₛ/2."
      },
      "limits": {
        "fr": "Illustration de traitement du signal ; aucun diagnostic d’un enregistrement UAP particulier.",
        "en": "Signal-processing illustration; no diagnosis of any particular UAP recording."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — Properties of Signal Sources, section 10",
          "url": "https://tf.nist.gov/phase/Properties/ten.htm"
        }
      ]
    },
    {
      "id": "lf-not-014-2",
      "document": "LF-NOT-014",
      "route": "notes/echantillonnage-repliement",
      "anchor": "part-2",
      "title": {
        "fr": "Exemple de laboratoire",
        "en": "Laboratory example"
      },
      "topic": {
        "fr": "Échantillonnage et repliement spectral",
        "en": "Sampling and aliasing"
      },
      "text": {
        "fr": "Un signal sinusoïdal de 7 Hz échantillonné à 10 Hz peut apparaître comme une oscillation de 3 Hz dans les échantillons, à une convention de phase près. Cet exemple synthétique illustre une ambiguïté de représentation et non un mouvement physique réel.",
        "en": "A 7 Hz sinusoid sampled at 10 Hz can appear as a 3 Hz oscillation in the samples, up to phase convention. This synthetic example demonstrates representational ambiguity, not real physical motion."
      },
      "limits": {
        "fr": "Illustration de traitement du signal ; aucun diagnostic d’un enregistrement UAP particulier.",
        "en": "Signal-processing illustration; no diagnosis of any particular UAP recording."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — Properties of Signal Sources, section 10",
          "url": "https://tf.nist.gov/phase/Properties/ten.htm"
        }
      ]
    },
    {
      "id": "lf-not-014-3",
      "document": "LF-NOT-014",
      "route": "notes/echantillonnage-repliement",
      "anchor": "part-3",
      "title": {
        "fr": "Interprétation des enregistrements",
        "en": "Interpreting recordings"
      },
      "topic": {
        "fr": "Échantillonnage et repliement spectral",
        "en": "Sampling and aliasing"
      },
      "text": {
        "fr": "La fréquence d’acquisition, les transformations numériques et la durée d’enregistrement affectent le contenu spectral observable. L’analyse d’une séquence publiée sans métadonnées suffisantes ne permet pas nécessairement d’établir l’origine d’une fréquence apparente.",
        "en": "Acquisition frequency, digital transformations and recording duration affect observable spectral content. Analysis of a published sequence without adequate metadata may not establish the origin of an apparent frequency."
      },
      "limits": {
        "fr": "Illustration de traitement du signal ; aucun diagnostic d’un enregistrement UAP particulier.",
        "en": "Signal-processing illustration; no diagnosis of any particular UAP recording."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-017-1",
      "document": "LF-NOT-017",
      "route": "notes/vecteurs-tests-reproductibilite",
      "anchor": "part-1",
      "title": {
        "fr": "Vecteurs de référence",
        "en": "Reference vectors"
      },
      "topic": {
        "fr": "Vecteurs de test et reproductibilité logicielle",
        "en": "Test vectors and software reproducibility"
      },
      "text": {
        "fr": "Le RFC 8032, section 7, fournit des vecteurs EdDSA publics. Chaque cas associe les paramètres de l’algorithme, un message et un résultat attendu. Le test doit comparer les octets exacts et signaler séparément les écarts de format et de résultat. Les clés publiées pour les essais ne doivent pas être réutilisées en production.",
        "en": "RFC 8032, section 7, supplies public EdDSA test vectors. Each case associates algorithm parameters, a message and an expected result. A test must compare exact bytes and report format and result discrepancies separately. Published test keys must not be reused in production."
      },
      "limits": {
        "fr": "Protocole méthodologique ; aucun vecteur propre à DÆMON n’a été exécuté dans le cadre de cette note.",
        "en": "Methodological protocol; no DÆMON-specific vector was executed for this note."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "RFC 8032 — EdDSA, §7 Test Vectors",
          "url": "https://www.rfc-editor.org/rfc/rfc8032.html#section-7"
        }
      ]
    },
    {
      "id": "lf-not-017-2",
      "document": "LF-NOT-017",
      "route": "notes/vecteurs-tests-reproductibilite",
      "anchor": "part-2",
      "title": {
        "fr": "Cas négatifs et limites",
        "en": "Negative cases and limitations"
      },
      "topic": {
        "fr": "Vecteurs de test et reproductibilité logicielle",
        "en": "Test vectors and software reproducibility"
      },
      "text": {
        "fr": "Un plan d’essai comprend les cas acceptés, les entrées mal formées et les altérations contrôlées d’un message. Il précise avant l’exécution la sortie attendue ou la catégorie de rejet. Un test réussi n’établit que la conformité au cas exécuté ; la couverture des chemins et la sécurité de l’intégration demeurent distinctes.",
        "en": "A test plan includes accepted cases, malformed inputs and controlled message alterations. It specifies expected output or rejection category before execution. A successful test establishes conformance only for the executed case; path coverage and integration security remain distinct."
      },
      "limits": {
        "fr": "Protocole méthodologique ; aucun vecteur propre à DÆMON n’a été exécuté dans le cadre de cette note.",
        "en": "Methodological protocol; no DÆMON-specific vector was executed for this note."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "RFC 8032 — EdDSA, §7 Test Vectors",
          "url": "https://www.rfc-editor.org/rfc/rfc8032.html#section-7"
        }
      ]
    },
    {
      "id": "lf-not-017-3",
      "document": "LF-NOT-017",
      "route": "notes/vecteurs-tests-reproductibilite",
      "anchor": "part-3",
      "title": {
        "fr": "Dossier reproductible",
        "en": "Reproducible package"
      },
      "topic": {
        "fr": "Vecteurs de test et reproductibilité logicielle",
        "en": "Test vectors and software reproducibility"
      },
      "text": {
        "fr": "Conserver la version du code, les dépendances, les données d’essai, les instructions, les empreintes des fichiers et les résultats bruts. Les critères ACM d’évaluation des artefacts distinguent leur disponibilité, leur fonctionnalité et la reproduction indépendante des résultats. Une empreinte démontre l’identité des octets comparés, pas la validité scientifique du contenu.",
        "en": "Retain code version, dependencies, test data, instructions, file hashes and raw results. ACM artifact evaluation criteria distinguish availability, functionality and independent reproduction of results. A hash establishes identity of compared bytes, not scientific validity of content."
      },
      "limits": {
        "fr": "Protocole méthodologique ; aucun vecteur propre à DÆMON n’a été exécuté dans le cadre de cette note.",
        "en": "Methodological protocol; no DÆMON-specific vector was executed for this note."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "ACM SIGSIM PADS — Reproducibility and Artifact Evaluation",
          "url": "https://sigsim.acm.org/conf/pads/2025/blog/artifact-evaluation/"
        }
      ]
    },
    {
      "id": "lf-not-018-1",
      "document": "LF-NOT-018",
      "route": "notes/verification-formelle-distribuee",
      "anchor": "part-1",
      "title": {
        "fr": "Système de transitions",
        "en": "Transition system"
      },
      "topic": {
        "fr": "Vérification formelle des systèmes distribués",
        "en": "Formal verification of distributed systems"
      },
      "text": {
        "fr": "Un modèle abstrait est défini par un ensemble d’états, des états initiaux et des transitions autorisées. TLA+ permet de spécifier les comportements d’un système ; TLC explore des modèles d’états explicites et peut rechercher des violations de propriétés dans les limites du modèle choisi.",
        "en": "An abstract model is defined by a state set, initial states and allowed transitions. TLA+ specifies system behaviors; TLC explores explicit-state models and can search for property violations within the selected model."
      },
      "limits": {
        "fr": "Modèle pédagogique, non exécuté dans TLC ; aucune preuve formelle du système DÆMON revendiquée.",
        "en": "Teaching model, not executed in TLC; no formal proof of DÆMON claimed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Leslie Lamport — TLA+",
          "url": "https://lamport.azurewebsites.net/tla/tla.html"
        },
        {
          "title": "Leslie Lamport — TLA+ Tools",
          "url": "https://lamport.azurewebsites.net/tla/tools.html"
        }
      ]
    },
    {
      "id": "lf-not-018-2",
      "document": "LF-NOT-018",
      "route": "notes/verification-formelle-distribuee",
      "anchor": "part-2",
      "title": {
        "fr": "Exemple fini",
        "en": "Finite example"
      },
      "topic": {
        "fr": "Vérification formelle des systèmes distribués",
        "en": "Formal verification of distributed systems"
      },
      "text": {
        "fr": "Considérons un registre de tâches fictif, dont chaque tâche possède un état parmi prêt, en cours et terminé. Pour deux tâches, neuf combinaisons d’états sont possibles avant contraintes. Un invariant pédagogique interdit une transition directe de prêt vers terminé ; formulé correctement, il porte sur les transitions plutôt que sur le seul état courant. Une exploration exhaustive du modèle borné peut identifier une transition qui le viole.",
        "en": "Consider a fictional task register with states ready, running and done. Two tasks yield nine state combinations before constraints. A teaching property forbids a direct ready-to-done transition; properly formulated it constrains transitions rather than the current state alone. Exhaustive exploration of the bounded model can identify a violating transition."
      },
      "limits": {
        "fr": "Modèle pédagogique, non exécuté dans TLC ; aucune preuve formelle du système DÆMON revendiquée.",
        "en": "Teaching model, not executed in TLC; no formal proof of DÆMON claimed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-018-3",
      "document": "LF-NOT-018",
      "route": "notes/verification-formelle-distribuee",
      "anchor": "part-3",
      "title": {
        "fr": "Sûreté et vivacité",
        "en": "Safety and liveness"
      },
      "topic": {
        "fr": "Vérification formelle des systèmes distribués",
        "en": "Formal verification of distributed systems"
      },
      "text": {
        "fr": "Une propriété de sûreté exclut certains comportements indésirables ; la vivacité exprime qu’un événement souhaité finit par se produire sous certaines hypothèses. Les hypothèses de planification et de livraison doivent être explicites. Une vérification bornée ne constitue pas automatiquement une preuve pour un système réel de taille quelconque.",
        "en": "A safety property excludes undesirable behaviors; liveness expresses that a desired event eventually occurs under stated assumptions. Scheduling and delivery assumptions must be explicit. Bounded checking is not automatically a proof for a real system of arbitrary size."
      },
      "limits": {
        "fr": "Modèle pédagogique, non exécuté dans TLC ; aucune preuve formelle du système DÆMON revendiquée.",
        "en": "Teaching model, not executed in TLC; no formal proof of DÆMON claimed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Leslie Lamport — TLA+",
          "url": "https://lamport.azurewebsites.net/tla/tla.html"
        },
        {
          "title": "Leslie Lamport — TLA+ Tools",
          "url": "https://lamport.azurewebsites.net/tla/tools.html"
        }
      ]
    },
    {
      "id": "lf-not-019-1",
      "document": "LF-NOT-019",
      "route": "notes/archives-analyse-quantitative",
      "anchor": "part-1",
      "title": {
        "fr": "Unité et provenance",
        "en": "Unit and provenance"
      },
      "topic": {
        "fr": "Analyse quantitative des fonds d’archives",
        "en": "Quantitative analysis of archival collections"
      },
      "text": {
        "fr": "Les instruments de recherche archivistique décrivent des ensembles à différents niveaux. Une notice de fonds, une boîte et un document ne constituent pas des unités interchangeables. Le catalogue NARA et ses données ouvertes permettent d’étudier la couverture descriptive, à condition de conserver le niveau de chaque notice.",
        "en": "Archival finding aids describe collections at different levels. A collection record, box and document are not interchangeable units. NARA catalog and open datasets support studies of descriptive coverage, provided each record's level is retained."
      },
      "limits": {
        "fr": "Données fictives ; aucun taux réel de complétude des archives du renseignement n’est estimé.",
        "en": "Fictional data; no real completeness rate for intelligence archives is estimated."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NARA — Archival Descriptions dataset",
          "url": "https://www.archives.gov/open/dataset-arc.html"
        },
        {
          "title": "Library of Congress — Archival Description",
          "url": "https://www.loc.gov/librarians/archival-description/"
        }
      ]
    },
    {
      "id": "lf-not-019-2",
      "document": "LF-NOT-019",
      "route": "notes/archives-analyse-quantitative",
      "anchor": "part-2",
      "title": {
        "fr": "Exemple synthétique",
        "en": "Synthetic example"
      },
      "topic": {
        "fr": "Analyse quantitative des fonds d’archives",
        "en": "Quantitative analysis of archival collections"
      },
      "text": {
        "fr": "Dans un lot fictif de 40 notices de documents, 28 possèdent une date complète, 8 une date approximative et 4 aucune date. La complétude exacte est 28/40 = 70 %, tandis que la présence de toute indication temporelle vaut 36/40 = 90 %. Ces deux taux répondent à des questions distinctes. Les notices sans date ne doivent pas disparaître silencieusement du dénominateur.",
        "en": "In a fictional batch of 40 document records, 28 have complete dates, 8 approximate dates and 4 no date. Exact-date completeness is 28/40 = 70%, while presence of any temporal indication is 36/40 = 90%. These rates address different questions. Undated records must not silently disappear from the denominator."
      },
      "limits": {
        "fr": "Données fictives ; aucun taux réel de complétude des archives du renseignement n’est estimé.",
        "en": "Fictional data; no real completeness rate for intelligence archives is estimated."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-019-3",
      "document": "LF-NOT-019",
      "route": "notes/archives-analyse-quantitative",
      "anchor": "part-3",
      "title": {
        "fr": "Reproductibilité du corpus",
        "en": "Corpus reproducibility"
      },
      "topic": {
        "fr": "Analyse quantitative des fonds d’archives",
        "en": "Quantitative analysis of archival collections"
      },
      "text": {
        "fr": "Consigner les requêtes, les critères d’inclusion et d’exclusion, la date d’extraction, les identifiants archivistiques et le traitement des doublons. Conserver les données initiales et la table normalisée séparément. Tout résultat doit préciser s’il concerne des descriptions archivistiques, des pièces numérisées ou des documents effectivement consultés.",
        "en": "Record queries, inclusion and exclusion criteria, extraction date, archival identifiers and deduplication rules. Keep raw records and normalized tables separately. Results must state whether they concern archival descriptions, digitized items or documents actually examined."
      },
      "limits": {
        "fr": "Données fictives ; aucun taux réel de complétude des archives du renseignement n’est estimé.",
        "en": "Fictional data; no real completeness rate for intelligence archives is estimated."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NARA — Archival Descriptions dataset",
          "url": "https://www.archives.gov/open/dataset-arc.html"
        },
        {
          "title": "Library of Congress — Archival Description",
          "url": "https://www.loc.gov/librarians/archival-description/"
        }
      ]
    },
    {
      "id": "lf-not-020-1",
      "document": "LF-NOT-020",
      "route": "notes/chronologies-graphes-institutionnels",
      "anchor": "part-1",
      "title": {
        "fr": "Graphe documentaire",
        "en": "Documentary graph"
      },
      "topic": {
        "fr": "Chronologies technologiques et graphes institutionnels",
        "en": "Technology timelines and institutional graphs"
      },
      "text": {
        "fr": "Un graphe historique peut représenter des institutions publiques, des collections et des projets documentés. Chaque relation doit posséder un type, une période et une référence. Les instruments de recherche signalent les producteurs et le contexte des archives ; leur existence ne démontre pas à elle seule une relation causale entre deux institutions.",
        "en": "A historical graph can represent public institutions, collections and documented projects. Each relation requires a type, period and reference. Finding aids identify creators and archival context; their existence alone does not establish a causal relationship between institutions."
      },
      "limits": {
        "fr": "Exemple abstrait sans cartographie de personnes, de cibles ou de réseaux opérationnels actuels.",
        "en": "Abstract example without mapping people, targets or current operational networks."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NARA — Finding Aid Requirements",
          "url": "https://www.archives.gov/records-mgmt/accessioning/finding-aid.html"
        },
        {
          "title": "Library of Congress — Archival Description",
          "url": "https://www.loc.gov/librarians/archival-description/"
        }
      ]
    },
    {
      "id": "lf-not-020-2",
      "document": "LF-NOT-020",
      "route": "notes/chronologies-graphes-institutionnels",
      "anchor": "part-2",
      "title": {
        "fr": "Mesure illustrative",
        "en": "Illustrative measure"
      },
      "topic": {
        "fr": "Chronologies technologiques et graphes institutionnels",
        "en": "Technology timelines and institutional graphs"
      },
      "text": {
        "fr": "Dans un graphe simple non orienté de quatre nœuds fictifs et trois arêtes, la densité vaut 2m/[n(n−1)] = 6/12 = 0,5. Elle décrit la proportion d’arêtes présentes parmi les arêtes possibles du modèle. La densité d’un graphe documentaire incomplet ne mesure ni influence politique ni pouvoir institutionnel.",
        "en": "In a simple undirected graph of four fictional nodes and three edges, density is 2m/[n(n−1)] = 6/12 = 0.5. It describes the proportion of present edges among possible edges in the model. Density in an incomplete documentary graph measures neither political influence nor institutional power."
      },
      "limits": {
        "fr": "Exemple abstrait sans cartographie de personnes, de cibles ou de réseaux opérationnels actuels.",
        "en": "Abstract example without mapping people, targets or current operational networks."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-020-3",
      "document": "LF-NOT-020",
      "route": "notes/chronologies-graphes-institutionnels",
      "anchor": "part-3",
      "title": {
        "fr": "Temps et incertitude",
        "en": "Time and uncertainty"
      },
      "topic": {
        "fr": "Chronologies technologiques et graphes institutionnels",
        "en": "Technology timelines and institutional graphs"
      },
      "text": {
        "fr": "Séparer la date de création d’une institution, la durée d’un projet et la date du document attestant une relation. Les intervalles incertains doivent rester explicites. Une relation absente du graphe signifie seulement qu’elle n’est pas représentée dans le corpus ; elle ne démontre pas son inexistence.",
        "en": "Separate an institution's creation date, a project's duration and the date of the document supporting a relation. Uncertain intervals must remain explicit. A missing graph relation means only that it is not represented in the corpus, not that it never existed."
      },
      "limits": {
        "fr": "Exemple abstrait sans cartographie de personnes, de cibles ou de réseaux opérationnels actuels.",
        "en": "Abstract example without mapping people, targets or current operational networks."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Library of Congress — Archival Description",
          "url": "https://www.loc.gov/librarians/archival-description/"
        }
      ]
    },
    {
      "id": "lf-not-021-1",
      "document": "LF-NOT-021",
      "route": "notes/optique-resolution-instrumentale",
      "anchor": "part-1",
      "title": {
        "fr": "Limite de diffraction",
        "en": "Diffraction limit"
      },
      "topic": {
        "fr": "Optique instrumentale et résolution des images",
        "en": "Instrumental optics and image resolution"
      },
      "text": {
        "fr": "Pour une ouverture circulaire idéale, le critère de Rayleigh donne une séparation angulaire θ ≈ 1,22λ/D en radians, où λ est la longueur d’onde et D le diamètre de l’ouverture. Ce modèle suppose notamment une ouverture suffisamment grande devant la longueur d’onde. Il ne décrit pas toutes les limites d’un système d’imagerie réel.",
        "en": "For an ideal circular aperture, the Rayleigh criterion gives angular separation θ ≈ 1.22λ/D in radians, where λ is wavelength and D aperture diameter. The model assumes an aperture sufficiently large relative to wavelength. It does not describe every limitation of a real imaging system."
      },
      "limits": {
        "fr": "Exercice proposé sur une mire fixe, non exécuté ; aucune caractérisation d’un UAP réel.",
        "en": "Proposed exercise using a stationary chart, not performed; no characterization of a real UAP."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenStax — Circular Apertures and Resolution",
          "url": "https://openstax.org/books/university-physics-volume-3/pages/4-5-circular-apertures-and-resolution"
        }
      ]
    },
    {
      "id": "lf-not-021-2",
      "document": "LF-NOT-021",
      "route": "notes/optique-resolution-instrumentale",
      "anchor": "part-2",
      "title": {
        "fr": "Mire et résolution",
        "en": "Target and resolution"
      },
      "topic": {
        "fr": "Optique instrumentale et résolution des images",
        "en": "Instrumental optics and image resolution"
      },
      "text": {
        "fr": "Dans un essai d’imagerie sur une mire immobile, enregistrer les conditions de lumière, l’échelle de référence, les réglages et le fichier original. Comparer les détails visibles à différents agrandissements numériques permet de distinguer la taille d’affichage de l’information effectivement enregistrée. L’interpolation ne garantit pas la récupération de détails absents des données.",
        "en": "In an imaging test using a stationary laboratory chart, record lighting conditions, reference scale, settings and original file. Comparing visible details at different digital magnifications distinguishes display size from recorded information. Interpolation does not guarantee recovery of details absent from the data."
      },
      "limits": {
        "fr": "Exercice proposé sur une mire fixe, non exécuté ; aucune caractérisation d’un UAP réel.",
        "en": "Proposed exercise using a stationary chart, not performed; no characterization of a real UAP."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-021-3",
      "document": "LF-NOT-021",
      "route": "notes/optique-resolution-instrumentale",
      "anchor": "part-3",
      "title": {
        "fr": "Critère de conclusion",
        "en": "Conclusion criterion"
      },
      "topic": {
        "fr": "Optique instrumentale et résolution des images",
        "en": "Instrumental optics and image resolution"
      },
      "text": {
        "fr": "Le résultat doit spécifier ce que la mire permet de séparer et dans quelles conditions. Flou, bruit, saturation et compression peuvent limiter l’interprétation. Pour une observation sans données originales ni calibration, une mesure de taille ou une attribution de forme doit rester conditionnelle.",
        "en": "The result must specify which chart features can be resolved and under what conditions. Blur, noise, saturation and compression may limit interpretation. For an observation without original data or calibration, size estimates and shape attribution must remain conditional."
      },
      "limits": {
        "fr": "Exercice proposé sur une mire fixe, non exécuté ; aucune caractérisation d’un UAP réel.",
        "en": "Proposed exercise using a stationary chart, not performed; no characterization of a real UAP."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenStax — Circular Apertures and Resolution",
          "url": "https://openstax.org/books/university-physics-volume-3/pages/4-5-circular-apertures-and-resolution"
        }
      ]
    },
    {
      "id": "lf-not-022-1",
      "document": "LF-NOT-022",
      "route": "notes/statistiques-hypotheses-refutabilite",
      "anchor": "part-1",
      "title": {
        "fr": "Hypothèses définies avant analyse",
        "en": "Hypotheses defined before analysis"
      },
      "topic": {
        "fr": "Statistiques, hypothèses concurrentes et réfutabilité",
        "en": "Statistics, competing hypotheses and falsifiability"
      },
      "text": {
        "fr": "Une hypothèse doit préciser les observations compatibles avec elle et celles susceptibles de la contredire. Une comparaison statistique suppose un modèle des données, des conditions d’application et un critère décidé avant examen des résultats. Une non-réjection ne prouve pas l’hypothèse nulle.",
        "en": "A hypothesis must identify observations compatible with it and those that could contradict it. Statistical comparison requires a data model, applicability conditions and a criterion decided before examining results. Failure to reject does not prove the null hypothesis."
      },
      "limits": {
        "fr": "Données fictives et hypothèses statistiques explicites ; aucun résultat probabiliste concernant un événement UAP réel.",
        "en": "Fictional data and explicit statistical assumptions; no probabilistic conclusion about a real UAP event."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — Confidence Intervals",
          "url": "https://www.itl.nist.gov/div898/handbook/prc/section1/prc14.htm"
        },
        {
          "title": "NIST — Confidence Limits for the Mean",
          "url": "https://itl.nist.gov/div898/handbook/eda/section3/eda352.htm"
        }
      ]
    },
    {
      "id": "lf-not-022-2",
      "document": "LF-NOT-022",
      "route": "notes/statistiques-hypotheses-refutabilite",
      "anchor": "part-2",
      "title": {
        "fr": "Exemple numérique fictif",
        "en": "Fictional numerical example"
      },
      "topic": {
        "fr": "Statistiques, hypothèses concurrentes et réfutabilité",
        "en": "Statistics, competing hypotheses and falsifiability"
      },
      "text": {
        "fr": "Dans un contrôle de laboratoire fictif, une moyenne vaut 10,0 unités, l’écart-type de population supposé connu vaut 2,0 unités et n = 100 observations indépendantes. Sous hypothèses normales, l’intervalle bilatéral à 95 % est 10,0 ± 1,96 × 2/√100, soit [9,608 ; 10,392]. Le niveau de confiance concerne la procédure répétée, non une probabilité attribuée après coup au paramètre fixe.",
        "en": "In a fictional laboratory control, the mean is 10.0 units, the assumed known population standard deviation is 2.0 units and n = 100 independent observations. Under normal assumptions the two-sided 95% interval is 10.0 ± 1.96 × 2/√100, or [9.608, 10.392]. Confidence level concerns the repeated procedure, not a posterior probability assigned to a fixed parameter."
      },
      "limits": {
        "fr": "Données fictives et hypothèses statistiques explicites ; aucun résultat probabiliste concernant un événement UAP réel.",
        "en": "Fictional data and explicit statistical assumptions; no probabilistic conclusion about a real UAP event."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — Confidence Intervals",
          "url": "https://www.itl.nist.gov/div898/handbook/prc/section1/prc14.htm"
        },
        {
          "title": "NIST — Confidence Limits for the Mean",
          "url": "https://itl.nist.gov/div898/handbook/eda/section3/eda352.htm"
        }
      ]
    },
    {
      "id": "lf-not-022-3",
      "document": "LF-NOT-022",
      "route": "notes/statistiques-hypotheses-refutabilite",
      "anchor": "part-3",
      "title": {
        "fr": "Hypothèses concurrentes",
        "en": "Competing hypotheses"
      },
      "topic": {
        "fr": "Statistiques, hypothèses concurrentes et réfutabilité",
        "en": "Statistics, competing hypotheses and falsifiability"
      },
      "text": {
        "fr": "Plusieurs explications peuvent produire des observations semblables. Une analyse doit distinguer les prédictions communes des prédictions discriminantes, documenter les données manquantes et éviter de transformer une anomalie statistique en preuve d’une cause spécifique. Les comparaisons multiples et les sélections a posteriori doivent être déclarées.",
        "en": "Multiple explanations may generate similar observations. Analysis must distinguish shared from discriminating predictions, document missing data and avoid converting a statistical anomaly into proof of a specific cause. Multiple comparisons and post-hoc selection must be disclosed."
      },
      "limits": {
        "fr": "Données fictives et hypothèses statistiques explicites ; aucun résultat probabiliste concernant un événement UAP réel.",
        "en": "Fictional data and explicit statistical assumptions; no probabilistic conclusion about a real UAP event."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-023-1",
      "document": "LF-NOT-023",
      "route": "notes/microscopie-conservation",
      "anchor": "part-1",
      "title": {
        "fr": "Des techniques complémentaires",
        "en": "Complementary techniques"
      },
      "topic": {
        "fr": "Microscopie et caractérisation non destructive du patrimoine",
        "en": "Microscopy and nondestructive heritage characterization"
      },
      "text": {
        "fr": "L’Institut canadien de conservation utilise l’examen optique, des techniques spectroscopiques et des méthodes analytiques adaptées aux objets patrimoniaux. La microscopie visible renseigne sur les structures observables ; la spectroscopie infrarouge peut contribuer à identifier des constituants. Certaines méthodes requièrent un prélèvement, d’autres permettent des examens sans prélèvement.",
        "en": "The Canadian Conservation Institute uses optical examination, spectroscopy and analytical methods suited to heritage objects. Visible microscopy informs on observable structures; infrared spectroscopy may assist constituent identification. Some methods require sampling; others permit examination without sampling."
      },
      "limits": {
        "fr": "Protocole documentaire de conservation ; aucune analyse de pièce réelle ni prescription de fabrication.",
        "en": "Conservation documentation protocol; no analysis of an actual object or manufacturing prescription."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "CCI — Scientific examination and analysis services",
          "url": "https://www.canada.ca/en/conservation-institute/services/scientific-services/scientific-examination-analysis-services.html"
        },
        {
          "title": "CCI — On-site scientific services",
          "url": "https://www.canada.ca/en/conservation-institute/services/scientific-services/on-site-scientific-services.html"
        }
      ]
    },
    {
      "id": "lf-not-023-2",
      "document": "LF-NOT-023",
      "route": "notes/microscopie-conservation",
      "anchor": "part-2",
      "title": {
        "fr": "Documentation d’une observation",
        "en": "Documenting an observation"
      },
      "topic": {
        "fr": "Microscopie et caractérisation non destructive du patrimoine",
        "en": "Microscopy and nondestructive heritage characterization"
      },
      "text": {
        "fr": "Un dossier d’imagerie doit conserver l’original, l’échelle, les conditions d’éclairage et une description de la zone examinée. Pour un objet fragile, privilégier les examens autorisés par le responsable de conservation. Une observation de surface ne suffit pas à caractériser toutes les couches d’un objet composite.",
        "en": "An imaging record should preserve the original, scale, illumination conditions and a description of the examined area. For fragile objects, prioritize examinations approved by the conservation manager. A surface observation cannot characterize every layer of a composite object."
      },
      "limits": {
        "fr": "Protocole documentaire de conservation ; aucune analyse de pièce réelle ni prescription de fabrication.",
        "en": "Conservation documentation protocol; no analysis of an actual object or manufacturing prescription."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "CCI — Scientific examination and analysis services",
          "url": "https://www.canada.ca/en/conservation-institute/services/scientific-services/scientific-examination-analysis-services.html"
        }
      ]
    },
    {
      "id": "lf-not-023-3",
      "document": "LF-NOT-023",
      "route": "notes/microscopie-conservation",
      "anchor": "part-3",
      "title": {
        "fr": "Critères de validation",
        "en": "Validation criteria"
      },
      "topic": {
        "fr": "Microscopie et caractérisation non destructive du patrimoine",
        "en": "Microscopy and nondestructive heritage characterization"
      },
      "text": {
        "fr": "Distinguer les structures effectivement observées des attributions proposées. Comparer les résultats à des références documentées, consigner les incertitudes et demander une expertise complémentaire lorsque les signatures se recouvrent. Une composition compatible avec un matériau ne démontre ni sa date ni sa provenance.",
        "en": "Distinguish observed structures from proposed attributions. Compare results with documented references, record uncertainty and seek further expertise when signatures overlap. Composition compatible with a material establishes neither age nor provenance."
      },
      "limits": {
        "fr": "Protocole documentaire de conservation ; aucune analyse de pièce réelle ni prescription de fabrication.",
        "en": "Conservation documentation protocol; no analysis of an actual object or manufacturing prescription."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "CCI — Scientific examination and analysis services",
          "url": "https://www.canada.ca/en/conservation-institute/services/scientific-services/scientific-examination-analysis-services.html"
        },
        {
          "title": "CCI — On-site scientific services",
          "url": "https://www.canada.ca/en/conservation-institute/services/scientific-services/on-site-scientific-services.html"
        }
      ]
    },
    {
      "id": "lf-not-024-1",
      "document": "LF-NOT-024",
      "route": "notes/viscoelasticite-vieillissement",
      "anchor": "part-1",
      "title": {
        "fr": "Modèle de Maxwell",
        "en": "Maxwell model"
      },
      "topic": {
        "fr": "Viscoélasticité et vieillissement des matériaux organiques",
        "en": "Viscoelasticity and aging of organic materials"
      },
      "text": {
        "fr": "Dans un modèle viscoélastique linéaire idéal, un ressort de module E et un amortisseur de viscosité η placés en série donnent un temps de relaxation τ = η/E. Sous déformation maintenue, la contrainte décroît selon σ(t) = σ₀ exp(−t/τ). Le modèle ne représente qu’une composante possible d’un comportement complexe.",
        "en": "In an ideal linear viscoelastic model, a spring of modulus E and a dashpot of viscosity η in series yield relaxation time τ = η/E. Under constant strain, stress decays as σ(t) = σ₀ exp(−t/τ). The model represents only one possible component of complex behavior."
      },
      "limits": {
        "fr": "Modèle théorique générique ; aucun essai accéléré, estimation de durée de vie ou optimisation d’un fouet.",
        "en": "Generic theoretical model; no accelerated test, lifespan estimate or whip optimization."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Roylance — Linear Viscoelasticity, Engineering LibreTexts",
          "url": "https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_of_Materials_%28Roylance%29/05%3A_General_Stress_Analysis/5.04%3A_Linear_Viscoelasticity"
        }
      ]
    },
    {
      "id": "lf-not-024-2",
      "document": "LF-NOT-024",
      "route": "notes/viscoelasticite-vieillissement",
      "anchor": "part-2",
      "title": {
        "fr": "Exemple normalisé",
        "en": "Normalized example"
      },
      "topic": {
        "fr": "Viscoélasticité et vieillissement des matériaux organiques",
        "en": "Viscoelasticity and aging of organic materials"
      },
      "text": {
        "fr": "Pour un matériau fictif, au temps t = τ, le rapport σ(t)/σ₀ vaut exp(−1) ≈ 0,368. À t = 2τ, il vaut environ 0,135. Ces rapports sans dimension illustrent le modèle ; ils ne sont pas des propriétés mesurées du cuir, ni des paramètres d’un objet artisanal.",
        "en": "For a fictional material, at t = τ the ratio σ(t)/σ₀ equals exp(−1) ≈ 0.368. At t = 2τ it is approximately 0.135. These dimensionless ratios illustrate the model; they are not measured leather properties or craft-object parameters."
      },
      "limits": {
        "fr": "Modèle théorique générique ; aucun essai accéléré, estimation de durée de vie ou optimisation d’un fouet.",
        "en": "Generic theoretical model; no accelerated test, lifespan estimate or whip optimization."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Roylance — Linear Viscoelasticity, Engineering LibreTexts",
          "url": "https://eng.libretexts.org/Bookshelves/Mechanical_Engineering/Mechanics_of_Materials_%28Roylance%29/05%3A_General_Stress_Analysis/5.04%3A_Linear_Viscoelasticity"
        }
      ]
    },
    {
      "id": "lf-not-024-3",
      "document": "LF-NOT-024",
      "route": "notes/viscoelasticite-vieillissement",
      "anchor": "part-3",
      "title": {
        "fr": "Vieillissement et conservation",
        "en": "Aging and conservation"
      },
      "topic": {
        "fr": "Viscoélasticité et vieillissement des matériaux organiques",
        "en": "Viscoelasticity and aging of organic materials"
      },
      "text": {
        "fr": "Le vieillissement implique des transformations physiques ou chimiques qui ne se réduisent pas à une relaxation mécanique réversible. L’Institut canadien de conservation souligne les différences entre cuirs selon leur traitement et leur environnement. Comparer des observations datées et non invasives permet de suivre l’état d’un objet sans assimiler un modèle accéléré à sa durée de vie réelle.",
        "en": "Aging involves physical or chemical changes not reducible to reversible mechanical relaxation. The Canadian Conservation Institute emphasizes differences among leathers according to processing and environment. Comparing dated noninvasive observations supports condition monitoring without equating accelerated models with actual lifespan."
      },
      "limits": {
        "fr": "Modèle théorique générique ; aucun essai accéléré, estimation de durée de vie ou optimisation d’un fouet.",
        "en": "Generic theoretical model; no accelerated test, lifespan estimate or whip optimization."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "CCI — Caring for leather, skin and fur",
          "url": "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/caring-leather-skin-fur.html"
        }
      ]
    },
    {
      "id": "lf-not-025-1",
      "document": "LF-NOT-025",
      "route": "notes/thermodynamique-information-landauer",
      "anchor": "part-1",
      "title": {
        "fr": "Une borne physique",
        "en": "A physical bound"
      },
      "topic": {
        "fr": "Thermodynamique de l’information et limite de Landauer",
        "en": "Information thermodynamics and the Landauer bound"
      },
      "text": {
        "fr": "Pour la réinitialisation idéale d’un bit classique équiprobable dans un environnement thermique de température T, la limite de Landauer est kBT ln(2). À 300 K, avec kB = 1,380649 × 10⁻²³ J/K, elle vaut environ 2,87 × 10⁻²¹ J. Cette borne porte sur l’effacement d’information sous les hypothèses du modèle, non sur chaque opération logique.",
        "en": "For ideal reset of an equiprobable classical bit in a thermal environment at temperature T, the Landauer bound is kBT ln(2). At 300 K, using kB = 1.380649 × 10⁻²³ J/K, it is approximately 2.87 × 10⁻²¹ J. This bound concerns information erasure under the model assumptions, not every logic operation."
      },
      "limits": {
        "fr": "Calcul analytique et synthèse de résultats publiés ; aucune mesure de DÆMON ni preuve d’un rendement proche de la borne.",
        "en": "Analytical calculation and synthesis of published results; no DÆMON measurement or proof of near-bound efficiency."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Bérut et al. (2012), Experimental verification of Landauer’s principle",
          "url": "https://www.nature.com/articles/nature10872"
        },
        {
          "title": "Landauer Bound in the Context of Minimal Physical Principles (2024)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11119825/"
        }
      ]
    },
    {
      "id": "lf-not-025-2",
      "document": "LF-NOT-025",
      "route": "notes/thermodynamique-information-landauer",
      "anchor": "part-2",
      "title": {
        "fr": "Résultat expérimental publié",
        "en": "Published experimental result"
      },
      "topic": {
        "fr": "Thermodynamique de l’information et limite de Landauer",
        "en": "Information thermodynamics and the Landauer bound"
      },
      "text": {
        "fr": "Bérut et ses collègues ont étudié en 2012 un système bistable réalisé avec une particule colloïdale. La chaleur moyenne dissipée lors de l’effacement se rapproche de la borne dans la limite quasi statique. Cela établit un lien expérimental entre thermodynamique et information pour ce dispositif, et non une mesure de la consommation d’un processeur.",
        "en": "In 2012 Bérut and colleagues studied a bistable system implemented with a colloidal particle. Mean dissipated heat during erasure approaches the bound in the quasistatic limit. This provides experimental evidence linking thermodynamics and information in that device, not a processor power measurement."
      },
      "limits": {
        "fr": "Calcul analytique et synthèse de résultats publiés ; aucune mesure de DÆMON ni preuve d’un rendement proche de la borne.",
        "en": "Analytical calculation and synthesis of published results; no DÆMON measurement or proof of near-bound efficiency."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Bérut et al. (2012), Experimental verification of Landauer’s principle",
          "url": "https://www.nature.com/articles/nature10872"
        }
      ]
    },
    {
      "id": "lf-not-025-3",
      "document": "LF-NOT-025",
      "route": "notes/thermodynamique-information-landauer",
      "anchor": "part-3",
      "title": {
        "fr": "Portée architecturale",
        "en": "Architectural implications"
      },
      "topic": {
        "fr": "Thermodynamique de l’information et limite de Landauer",
        "en": "Information thermodynamics and the Landauer bound"
      },
      "text": {
        "fr": "Pour comparer des architectures de calcul, distinguer la borne thermodynamique, l’énergie de commutation, les accès mémoire et les charges auxiliaires. Réduire les effacements logiques ne garantit pas une réduction équivalente de la consommation totale ; la durée d’exécution, la correction d’erreurs et les coûts matériels restent pertinents.",
        "en": "When comparing computational architectures, distinguish the thermodynamic bound, switching energy, memory accesses and auxiliary loads. Reducing logical erasures does not guarantee equivalent total energy savings; runtime, error correction and hardware costs remain relevant."
      },
      "limits": {
        "fr": "Calcul analytique et synthèse de résultats publiés ; aucune mesure de DÆMON ni preuve d’un rendement proche de la borne.",
        "en": "Analytical calculation and synthesis of published results; no DÆMON measurement or proof of near-bound efficiency."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Landauer Bound in the Context of Minimal Physical Principles (2024)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11119825/"
        },
        {
          "title": "Horowitz (2014), Computing’s energy problem",
          "url": "https://ieeexplore.ieee.org/document/6757323"
        }
      ]
    },
    {
      "id": "lf-not-026-1",
      "document": "LF-NOT-026",
      "route": "notes/complexite-energie-calcul",
      "anchor": "part-1",
      "title": {
        "fr": "Complexité et ressources physiques",
        "en": "Complexity and physical resources"
      },
      "topic": {
        "fr": "Complexité algorithmique et bilan énergétique du calcul",
        "en": "Algorithmic complexity and computational energy budgets"
      },
      "text": {
        "fr": "La notation O décrit une borne asymptotique de croissance, pas une durée ou une énergie absolue. Deux algorithmes de même ordre peuvent avoir des coûts différents selon leur implémentation et leur matériel. Horowitz souligne notamment l’importance des transferts de données dans le bilan énergétique.",
        "en": "Big-O notation describes an asymptotic growth bound, not an absolute duration or energy. Two algorithms of the same order may have different costs depending on implementation and hardware. Horowitz notably emphasizes the significance of data movement in energy budgets."
      },
      "limits": {
        "fr": "Exemples arithmétiques fictifs ; aucun benchmark matériel ni résultat de consommation du projet.",
        "en": "Fictional arithmetic examples; no hardware benchmark or project energy result."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Horowitz (2014), Computing’s energy problem",
          "url": "https://ieeexplore.ieee.org/document/6757323"
        }
      ]
    },
    {
      "id": "lf-not-026-2",
      "document": "LF-NOT-026",
      "route": "notes/complexite-energie-calcul",
      "anchor": "part-2",
      "title": {
        "fr": "Bilan mesurable",
        "en": "Measurable budget"
      },
      "topic": {
        "fr": "Complexité algorithmique et bilan énergétique du calcul",
        "en": "Algorithmic complexity and computational energy budgets"
      },
      "text": {
        "fr": "L’énergie consommée sur une durée t est l’intégrale de P(t) sur cette durée. Pour une puissance constante fictive de 40 W pendant 25 s, E = 1 000 J. Une autre exécution à 20 W pendant 60 s demande 1 200 J : une puissance moindre n’implique donc pas nécessairement une énergie moindre.",
        "en": "Energy consumed over time t is the integral of P(t) over that interval. For hypothetical constant power of 40 W over 25 s, E = 1,000 J. Another run at 20 W over 60 s requires 1,200 J: lower power does not necessarily mean lower energy."
      },
      "limits": {
        "fr": "Exemples arithmétiques fictifs ; aucun benchmark matériel ni résultat de consommation du projet.",
        "en": "Fictional arithmetic examples; no hardware benchmark or project energy result."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-026-3",
      "document": "LF-NOT-026",
      "route": "notes/complexite-energie-calcul",
      "anchor": "part-3",
      "title": {
        "fr": "Comparer à travail égal",
        "en": "Compare equal work"
      },
      "topic": {
        "fr": "Complexité algorithmique et bilan énergétique du calcul",
        "en": "Algorithmic complexity and computational energy budgets"
      },
      "text": {
        "fr": "Un banc d’essai doit définir la tâche, la qualité du résultat, le périmètre de mesure et les conditions d’exécution. Une mesure au niveau du processeur et une mesure à la prise électrique ne sont pas directement interchangeables. Les coûts de mémoire et de périphériques doivent être inclus lorsque le périmètre est celui du système entier.",
        "en": "A benchmark must define the task, result quality, measurement boundary and execution conditions. CPU-level and wall-plug measurements are not directly interchangeable. Memory and peripheral costs must be included when the boundary covers the entire system."
      },
      "limits": {
        "fr": "Exemples arithmétiques fictifs ; aucun benchmark matériel ni résultat de consommation du projet.",
        "en": "Fictional arithmetic examples; no hardware benchmark or project energy result."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Horowitz (2014), Computing’s energy problem",
          "url": "https://ieeexplore.ieee.org/document/6757323"
        }
      ]
    },
    {
      "id": "lf-not-028-1",
      "document": "LF-NOT-028",
      "route": "notes/economie-recherche-industrie",
      "anchor": "part-1",
      "title": {
        "fr": "Catégories statistiques",
        "en": "Statistical categories"
      },
      "topic": {
        "fr": "Économie de la recherche et histoire industrielle",
        "en": "Research economics and industrial history"
      },
      "text": {
        "fr": "Le manuel de Frascati distingue recherche fondamentale, recherche appliquée et développement expérimental. Ces catégories ne constituent pas nécessairement des phases successives. La mesure de la R&D doit suivre des définitions cohérentes afin de comparer les institutions et les périodes.",
        "en": "The Frascati Manual distinguishes basic research, applied research and experimental development. These categories are not necessarily successive phases. R&D measurement requires consistent definitions to compare institutions and periods."
      },
      "limits": {
        "fr": "Données budgétaires fictives ; pas d’estimation de rentabilité ni d’analyse financière d’une institution réelle.",
        "en": "Fictional budget data; no profitability estimate or financial analysis of an actual institution."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OECD — Frascati Manual 2015",
          "url": "https://doi.org/10.1787/9789264239012-en"
        }
      ]
    },
    {
      "id": "lf-not-028-2",
      "document": "LF-NOT-028",
      "route": "notes/economie-recherche-industrie",
      "anchor": "part-2",
      "title": {
        "fr": "Exemple de lecture budgétaire",
        "en": "Illustrative budget reading"
      },
      "topic": {
        "fr": "Économie de la recherche et histoire industrielle",
        "en": "Research economics and industrial history"
      },
      "text": {
        "fr": "Dans un organisme fictif, 12 millions d’euros de R&D pour 80 millions de dépenses totales représentent 15 %. Ce rapport dépend des frontières comptables choisies. Il ne constitue pas un taux de réussite scientifique ni une mesure du rendement social. Comparer des montants à travers le temps exige aussi de préciser prix courants ou constants.",
        "en": "In a fictional organization, EUR 12 million in R&D out of EUR 80 million total expenditure represents 15%. The ratio depends on accounting boundaries. It is not a scientific success rate or a measure of social return. Comparing amounts over time also requires specifying current or constant prices."
      },
      "limits": {
        "fr": "Données budgétaires fictives ; pas d’estimation de rentabilité ni d’analyse financière d’une institution réelle.",
        "en": "Fictional budget data; no profitability estimate or financial analysis of an actual institution."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-028-3",
      "document": "LF-NOT-028",
      "route": "notes/economie-recherche-industrie",
      "anchor": "part-3",
      "title": {
        "fr": "De la recherche à l’industrie",
        "en": "From research to industry"
      },
      "topic": {
        "fr": "Économie de la recherche et histoire industrielle",
        "en": "Research economics and industrial history"
      },
      "text": {
        "fr": "Le manuel d’Oslo traite des activités d’innovation au-delà de la seule R&D. Les infrastructures de production, la formation, la normalisation et la commercialisation peuvent intervenir dans la diffusion d’un produit ou procédé. Il faut suivre séparément dépenses, résultats techniques et adoption effective.",
        "en": "The Oslo Manual covers innovation activities beyond R&D alone. Production infrastructure, training, standardization and commercialization can contribute to diffusion of a product or process. Expenditure, technical results and actual adoption should be tracked separately."
      },
      "limits": {
        "fr": "Données budgétaires fictives ; pas d’estimation de rentabilité ni d’analyse financière d’une institution réelle.",
        "en": "Fictional budget data; no profitability estimate or financial analysis of an actual institution."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OECD — Oslo Manual 2018, innovation activities",
          "url": "https://www.oecd.org/en/publications/2018/10/oslo-manual-2018_g1g9373b/full-report/component-10.html"
        }
      ]
    },
    {
      "id": "lf-not-033-1",
      "document": "LF-NOT-033",
      "route": "notes/graphes-systemes-distribues",
      "anchor": "part-1",
      "title": {
        "fr": "Représentation",
        "en": "Representation"
      },
      "topic": {
        "fr": "Graphes et systèmes distribués",
        "en": "Graphs and distributed systems"
      },
      "text": {
        "fr": "Un graphe G=(V,E) distingue les sommets V des relations E. Dans un graphe non orienté simple, la somme des degrés vaut 2|E|. Dans un exemple de quatre modules pédagogiques reliés en chaîne, les degrés sont 1, 2, 2 et 1 ; leur somme vaut 6 pour trois arêtes.",
        "en": "A graph G=(V,E) distinguishes vertices V from relations E. In a simple undirected graph, the sum of degrees equals 2|E|. In a teaching example of four modules connected in a chain, degrees are 1, 2, 2 and 1; their sum is 6 for three edges."
      },
      "limits": {
        "fr": "Graphe pédagogique, sans architecture opérationnelle de coordination autonome ni validation de DÆMON.",
        "en": "Teaching graph, without operational autonomous coordination architecture or DÆMON validation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-033-2",
      "document": "LF-NOT-033",
      "route": "notes/graphes-systemes-distribues",
      "anchor": "part-2",
      "title": {
        "fr": "Dynamique",
        "en": "Dynamics"
      },
      "topic": {
        "fr": "Graphes et systèmes distribués",
        "en": "Graphs and distributed systems"
      },
      "text": {
        "fr": "Un état associé aux sommets peut évoluer selon une règle discrète. Le graphe représente alors les dépendances du modèle, tandis que les équations spécifient son évolution. La présence d'une arête ne constitue pas une preuve de synchronisation ni de causalité physique.",
        "en": "A state associated with vertices may evolve according to a discrete rule. The graph then represents model dependencies while equations specify its evolution. An edge does not establish synchronization or physical causality."
      },
      "limits": {
        "fr": "Graphe pédagogique, sans architecture opérationnelle de coordination autonome ni validation de DÆMON.",
        "en": "Teaching graph, without operational autonomous coordination architecture or DÆMON validation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Scholarpedia — Nonlinear dynamical systems",
          "url": "https://www.scholarpedia.org/article/Nonlinear_dynamical_system"
        }
      ]
    },
    {
      "id": "lf-not-033-3",
      "document": "LF-NOT-033",
      "route": "notes/graphes-systemes-distribues",
      "anchor": "part-3",
      "title": {
        "fr": "Validation",
        "en": "Validation"
      },
      "topic": {
        "fr": "Graphes et systèmes distribués",
        "en": "Graphs and distributed systems"
      },
      "text": {
        "fr": "Pour une simulation, préciser l'orientation des arêtes, les conditions initiales, la règle de mise à jour et les unités. Comparer les résultats à des cas simples calculables avant d'interpréter des comportements complexes.",
        "en": "For simulation, specify edge direction, initial conditions, update rule and units. Compare results with analytically tractable cases before interpreting complex behavior."
      },
      "limits": {
        "fr": "Graphe pédagogique, sans architecture opérationnelle de coordination autonome ni validation de DÆMON.",
        "en": "Teaching graph, without operational autonomous coordination architecture or DÆMON validation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-034-1",
      "document": "LF-NOT-034",
      "route": "notes/automates-cellulaires-dynamique",
      "anchor": "part-1",
      "title": {
        "fr": "Modèle discret",
        "en": "Discrete model"
      },
      "topic": {
        "fr": "Automates cellulaires et dynamique discrète",
        "en": "Cellular automata and discrete dynamics"
      },
      "text": {
        "fr": "Un automate cellulaire possède un ensemble de cellules, des états discrets et une règle locale. Le jeu de la vie illustre des comportements collectifs issus de mises à jour déterministes. Les motifs obtenus dépendent aussi de l'état initial et des conditions aux limites.",
        "en": "A cellular automaton has cells, discrete states and a local rule. Conway's Game of Life illustrates collective behavior arising from deterministic updates. Patterns also depend on initial state and boundary conditions."
      },
      "limits": {
        "fr": "Modèles mathématiques élémentaires ; aucun système autonome réel ni mesure de cognition.",
        "en": "Elementary mathematical models; no real autonomous system or cognition measurement."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Scholarpedia — Nonlinear dynamical systems",
          "url": "https://www.scholarpedia.org/article/Nonlinear_dynamical_system"
        }
      ]
    },
    {
      "id": "lf-not-034-2",
      "document": "LF-NOT-034",
      "route": "notes/automates-cellulaires-dynamique",
      "anchor": "part-2",
      "title": {
        "fr": "Exemple analytique",
        "en": "Analytical example"
      },
      "topic": {
        "fr": "Automates cellulaires et dynamique discrète",
        "en": "Cellular automata and discrete dynamics"
      },
      "text": {
        "fr": "Pour la récurrence scalaire fictive x(t+1)=0,5x(t), avec x(0)=1, les valeurs successives sont 1, 0,5, 0,25 et 0,125. Cette dynamique converge vers zéro. Elle constitue un cas témoin de calcul discret, distinct d'un automate spatial.",
        "en": "For the fictional scalar recurrence x(t+1)=0.5x(t), with x(0)=1, successive values are 1, 0.5, 0.25 and 0.125. This dynamics converges to zero. It is a discrete-computation reference case, distinct from a spatial automaton."
      },
      "limits": {
        "fr": "Modèles mathématiques élémentaires ; aucun système autonome réel ni mesure de cognition.",
        "en": "Elementary mathematical models; no real autonomous system or cognition measurement."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Scholarpedia — Nonlinear dynamical systems",
          "url": "https://www.scholarpedia.org/article/Nonlinear_dynamical_system"
        }
      ]
    },
    {
      "id": "lf-not-034-3",
      "document": "LF-NOT-034",
      "route": "notes/automates-cellulaires-dynamique",
      "anchor": "part-3",
      "title": {
        "fr": "Interprétation",
        "en": "Interpretation"
      },
      "topic": {
        "fr": "Automates cellulaires et dynamique discrète",
        "en": "Cellular automata and discrete dynamics"
      },
      "text": {
        "fr": "Un motif émergent ne démontre ni intelligence ni intention. Pour étudier un système dynamique, documenter ses attracteurs éventuels, sa sensibilité aux conditions initiales et la différence entre comportement observé sur une durée finie et propriété démontrée.",
        "en": "An emergent pattern does not establish intelligence or intention. To study a dynamical system, document possible attractors, sensitivity to initial conditions and the difference between behavior observed over a finite duration and a proven property."
      },
      "limits": {
        "fr": "Modèles mathématiques élémentaires ; aucun système autonome réel ni mesure de cognition.",
        "en": "Elementary mathematical models; no real autonomous system or cognition measurement."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Scholarpedia — Nonlinear dynamical systems",
          "url": "https://www.scholarpedia.org/article/Nonlinear_dynamical_system"
        }
      ]
    },
    {
      "id": "lf-not-035-1",
      "document": "LF-NOT-035",
      "route": "notes/diffusion-technologique-logistique",
      "anchor": "part-1",
      "title": {
        "fr": "Modèle",
        "en": "Model"
      },
      "topic": {
        "fr": "Diffusion technologique et courbes logistiques",
        "en": "Technology diffusion and logistic curves"
      },
      "text": {
        "fr": "Une courbe logistique a(t)=K/(1+exp(−r(t−t₀))) décrit une trajectoire en S, avec saturation K, taux r et point médian t₀. L'OCDE emploie des modèles de diffusion apparentés pour étudier l'adoption de technologies numériques. Une courbe ajustée ne constitue pas une loi universelle d'innovation.",
        "en": "A logistic curve a(t)=K/(1+exp(−r(t−t₀))) describes an S-shaped trajectory with saturation K, rate r and midpoint t₀. OECD uses related diffusion models to study digital technology adoption. A fitted curve is not a universal law of innovation."
      },
      "limits": {
        "fr": "Paramètres fictifs ; aucune prévision sectorielle ou stratégie de compétition industrielle.",
        "en": "Fictional parameters; no sector forecast or industrial competition strategy."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OECD — Digital technology diffusion and the economy (2026)",
          "url": "https://www.oecd.org/en/publications/oecd-digital-economy-and-society-outlook-2026_022ed474-en/full-report/digital-technology-diffusion-and-the-economy_b355e780.html"
        }
      ]
    },
    {
      "id": "lf-not-035-2",
      "document": "LF-NOT-035",
      "route": "notes/diffusion-technologique-logistique",
      "anchor": "part-2",
      "title": {
        "fr": "Cas synthétique",
        "en": "Synthetic case"
      },
      "topic": {
        "fr": "Diffusion technologique et courbes logistiques",
        "en": "Technology diffusion and logistic curves"
      },
      "text": {
        "fr": "Avec K=1, r=1 par unité de temps et t₀=0, les valeurs aux temps −1, 0 et 1 sont environ 0,269, 0,500 et 0,731. Les valeurs illustrent la symétrie du modèle, sans prédire l'adoption réelle d'une technologie.",
        "en": "With K=1, r=1 per time unit and t₀=0, values at times −1, 0 and 1 are approximately 0.269, 0.500 and 0.731. They illustrate model symmetry without predicting actual adoption of a technology."
      },
      "limits": {
        "fr": "Paramètres fictifs ; aucune prévision sectorielle ou stratégie de compétition industrielle.",
        "en": "Fictional parameters; no sector forecast or industrial competition strategy."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-035-3",
      "document": "LF-NOT-035",
      "route": "notes/diffusion-technologique-logistique",
      "anchor": "part-3",
      "title": {
        "fr": "Évaluation",
        "en": "Evaluation"
      },
      "topic": {
        "fr": "Diffusion technologique et courbes logistiques",
        "en": "Technology diffusion and logistic curves"
      },
      "text": {
        "fr": "Distinguer diffusion de connaissances et adoption de produits. Comparer une courbe ajustée à des observations indépendantes, préciser le périmètre et examiner les écarts. Une saturation estimée à partir d'une courte série demeure incertaine.",
        "en": "Distinguish knowledge diffusion from product adoption. Compare a fitted curve against independent observations, state the scope and examine residuals. Saturation estimated from a short series remains uncertain."
      },
      "limits": {
        "fr": "Paramètres fictifs ; aucune prévision sectorielle ou stratégie de compétition industrielle.",
        "en": "Fictional parameters; no sector forecast or industrial competition strategy."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OECD — Oslo Manual, business innovation and knowledge flows",
          "url": "https://www.oecd.org/en/publications/2018/10/oslo-manual-2018_g1g9373b/full-report/component-12.html"
        }
      ]
    },
    {
      "id": "lf-not-037-1",
      "document": "LF-NOT-037",
      "route": "notes/simulation-optique-refraction",
      "anchor": "part-1",
      "title": {
        "fr": "Interface plane",
        "en": "Plane interface"
      },
      "topic": {
        "fr": "Simulation optique : réfraction et modèles idéaux",
        "en": "Optical simulation: refraction and ideal models"
      },
      "text": {
        "fr": "La loi de Snell-Descartes relie les angles à la normale par n₁ sin θ₁=n₂ sin θ₂ pour deux milieux homogènes isotropes. Elle décrit une interface idéalisée et ne suffit pas à représenter les gradients atmosphériques continus.",
        "en": "Snell's law relates angles to the normal by n₁ sin θ₁=n₂ sin θ₂ for two homogeneous isotropic media. It describes an idealized interface and is insufficient for continuous atmospheric gradients."
      },
      "limits": {
        "fr": "Exemple de laboratoire idéal ; aucune reconstruction ou simulation de poursuite d'un objet réel.",
        "en": "Ideal laboratory example; no reconstruction or tracking simulation of a real object."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenStax — Refraction",
          "url": "https://openstax.org/books/physics/pages/16-2-refraction"
        }
      ]
    },
    {
      "id": "lf-not-037-2",
      "document": "LF-NOT-037",
      "route": "notes/simulation-optique-refraction",
      "anchor": "part-2",
      "title": {
        "fr": "Exemple",
        "en": "Example"
      },
      "topic": {
        "fr": "Simulation optique : réfraction et modèles idéaux",
        "en": "Optical simulation: refraction and ideal models"
      },
      "text": {
        "fr": "Pour un rayon pédagogique à 30° passant d'un milieu d'indice 1 à un milieu d'indice 1,5, sin θ₂=1/3 et θ₂≈19,47°. Ce résultat analytique peut servir de référence à une simulation éducative d'interface plane.",
        "en": "For a teaching ray at 30° passing from a medium of index 1 into one of index 1.5, sin θ₂=1/3 and θ₂≈19.47°. This analytical result can serve as a reference for an educational plane-interface simulation."
      },
      "limits": {
        "fr": "Exemple de laboratoire idéal ; aucune reconstruction ou simulation de poursuite d'un objet réel.",
        "en": "Ideal laboratory example; no reconstruction or tracking simulation of a real object."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenStax — Refraction",
          "url": "https://openstax.org/books/physics/pages/16-2-refraction"
        }
      ]
    },
    {
      "id": "lf-not-037-3",
      "document": "LF-NOT-037",
      "route": "notes/simulation-optique-refraction",
      "anchor": "part-3",
      "title": {
        "fr": "Interférences et limites",
        "en": "Interference and limits"
      },
      "topic": {
        "fr": "Simulation optique : réfraction et modèles idéaux",
        "en": "Optical simulation: refraction and ideal models"
      },
      "text": {
        "fr": "La lumière présente aussi des phénomènes ondulatoires de diffraction et d'interférence. Le choix du modèle dépend de la question physique et de son domaine de validité. Une ressemblance visuelle entre une simulation et une photographie ne suffit pas à identifier un événement.",
        "en": "Light also exhibits wave phenomena of diffraction and interference. Model choice depends on the physical question and domain of validity. Visual similarity between a simulation and photograph does not establish event identity."
      },
      "limits": {
        "fr": "Exemple de laboratoire idéal ; aucune reconstruction ou simulation de poursuite d'un objet réel.",
        "en": "Ideal laboratory example; no reconstruction or tracking simulation of a real object."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenStax — Understanding diffraction and interference",
          "url": "https://openstax.org/books/physics/pages/17-1-understanding-diffraction-and-interference"
        }
      ]
    },
    {
      "id": "lf-not-038-1",
      "document": "LF-NOT-038",
      "route": "notes/donnees-synthetiques-validation",
      "anchor": "part-1",
      "title": {
        "fr": "Données produites",
        "en": "Generated data"
      },
      "topic": {
        "fr": "Données synthétiques et validation des modèles statistiques",
        "en": "Synthetic data and statistical model validation"
      },
      "text": {
        "fr": "Des données synthétiques sont générées par un modèle explicite ou appris. Elles peuvent faciliter l'évaluation de méthodes lorsqu'un corpus réel est limité. Leur représentativité dépend cependant du générateur et des critères de qualité. Le NIST étudie notamment cette question pour l'inspection industrielle civile.",
        "en": "Synthetic data are generated by an explicit or learned model. They can support method evaluation when real datasets are limited. Representativeness depends on the generator and quality criteria. NIST studies this issue notably for civilian industrial inspection."
      },
      "limits": {
        "fr": "Exemple statistique fictif ; aucune attribution d'origine UAP ni estimation instrumentale réelle.",
        "en": "Fictional statistical example; no attribution of UAP origin or real instrumental estimation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — Super Intelligence for Manufacturing",
          "url": "https://www.nist.gov/programs-projects/super-intelligence-si-manufacturing"
        }
      ]
    },
    {
      "id": "lf-not-038-2",
      "document": "LF-NOT-038",
      "route": "notes/donnees-synthetiques-validation",
      "anchor": "part-2",
      "title": {
        "fr": "Cas de référence",
        "en": "Reference case"
      },
      "topic": {
        "fr": "Données synthétiques et validation des modèles statistiques",
        "en": "Synthetic data and statistical model validation"
      },
      "text": {
        "fr": "Considérons les valeurs fictives 1, 2, 3, 4 et 5. Leur moyenne vaut 3 et leur variance de population vaut 2. Ces grandeurs sont des références calculables ; les reproduire ne prouve pas qu'un modèle reflète un phénomène extérieur.",
        "en": "Consider fictional values 1, 2, 3, 4 and 5. Their mean is 3 and population variance is 2. These are computable reference quantities; reproducing them does not establish that a model reflects an external phenomenon."
      },
      "limits": {
        "fr": "Exemple statistique fictif ; aucune attribution d'origine UAP ni estimation instrumentale réelle.",
        "en": "Fictional statistical example; no attribution of UAP origin or real instrumental estimation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-038-3",
      "document": "LF-NOT-038",
      "route": "notes/donnees-synthetiques-validation",
      "anchor": "part-3",
      "title": {
        "fr": "Validation indépendante",
        "en": "Independent validation"
      },
      "topic": {
        "fr": "Données synthétiques et validation des modèles statistiques",
        "en": "Synthetic data and statistical model validation"
      },
      "text": {
        "fr": "Séparer données d'ajustement, données de contrôle et observations réelles indépendantes lorsque disponibles. Décrire les biais du générateur, les métriques et les limites de transfert. La reproductibilité d'une simulation n'est pas une validation physique de son hypothèse.",
        "en": "Separate fitting data, checking data and independent real observations when available. Describe generator biases, metrics and transfer limitations. Simulation reproducibility is not physical validation of its hypothesis."
      },
      "limits": {
        "fr": "Exemple statistique fictif ; aucune attribution d'origine UAP ni estimation instrumentale réelle.",
        "en": "Fictional statistical example; no attribution of UAP origin or real instrumental estimation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — Super Intelligence for Manufacturing",
          "url": "https://www.nist.gov/programs-projects/super-intelligence-si-manufacturing"
        }
      ]
    },
    {
      "id": "lf-not-040-1",
      "document": "LF-NOT-040",
      "route": "notes/patrimoine-numerisation-3d",
      "anchor": "part-1",
      "title": {
        "fr": "Acquisition",
        "en": "Acquisition"
      },
      "topic": {
        "fr": "Numérisation 3D et conservation numérique du patrimoine",
        "en": "3D digitization and digital heritage preservation"
      },
      "text": {
        "fr": "Les recommandations européennes de numérisation 3D du patrimoine distinguent les méthodes selon les objets et objectifs de documentation. Les surfaces brillantes, transparentes ou mobiles peuvent limiter certaines acquisitions. Le choix doit tenir compte de la fragilité de l'objet et des droits de publication.",
        "en": "European guidance on 3D heritage digitization distinguishes methods by object and documentation objectives. Shiny, transparent or moving surfaces can limit some acquisitions. Selection must account for object fragility and publication rights."
      },
      "limits": {
        "fr": "Cadre patrimonial général ; aucun modèle 3D d'objet réel produit dans cette note.",
        "en": "General heritage framework; no 3D model of an actual object produced in this note."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "European Commission — Basic principles and tips for 3D digitisation of cultural heritage",
          "url": "https://digital-strategy.ec.europa.eu/en/library/basic-principles-and-tips-3d-digitisation-cultural-heritage"
        }
      ]
    },
    {
      "id": "lf-not-040-2",
      "document": "LF-NOT-040",
      "route": "notes/patrimoine-numerisation-3d",
      "anchor": "part-2",
      "title": {
        "fr": "Dossier numérique",
        "en": "Digital record"
      },
      "topic": {
        "fr": "Numérisation 3D et conservation numérique du patrimoine",
        "en": "3D digitization and digital heritage preservation"
      },
      "text": {
        "fr": "Préserver les fichiers originaux, la version dérivée, les métadonnées d'acquisition, l'échelle, les droits et les transformations documentées. Identifier séparément les parties observées et celles reconstruites ou interpolées. Une représentation publique allégée ne remplace pas l'archive de référence.",
        "en": "Preserve original files, derived versions, acquisition metadata, scale, rights and documented transformations. Distinguish observed parts from reconstructed or interpolated parts. A lightweight public representation does not replace the reference archive."
      },
      "limits": {
        "fr": "Cadre patrimonial général ; aucun modèle 3D d'objet réel produit dans cette note.",
        "en": "General heritage framework; no 3D model of an actual object produced in this note."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "European Commission — Basic principles and tips for 3D digitisation of cultural heritage",
          "url": "https://digital-strategy.ec.europa.eu/en/library/basic-principles-and-tips-3d-digitisation-cultural-heritage"
        },
        {
          "title": "European Commission — Study on quality in 3D digitisation of tangible cultural heritage",
          "url": "https://digital-strategy.ec.europa.eu/en/library/study-quality-3d-digitisation-tangible-cultural-heritage"
        }
      ]
    },
    {
      "id": "lf-not-040-3",
      "document": "LF-NOT-040",
      "route": "notes/patrimoine-numerisation-3d",
      "anchor": "part-3",
      "title": {
        "fr": "Validation et conservation",
        "en": "Validation and preservation"
      },
      "topic": {
        "fr": "Numérisation 3D et conservation numérique du patrimoine",
        "en": "3D digitization and digital heritage preservation"
      },
      "text": {
        "fr": "La qualité d'un modèle dépend de son objectif, qu'il s'agisse d'inventaire, d'étude ou de médiation. Comparer ses dimensions à des références autorisées et signaler les zones manquantes. La conservation numérique complète la conservation physique sans s'y substituer.",
        "en": "Model quality depends on its purpose, whether inventory, research or interpretation. Compare dimensions against authorized references and disclose missing areas. Digital preservation complements rather than replaces physical conservation."
      },
      "limits": {
        "fr": "Cadre patrimonial général ; aucun modèle 3D d'objet réel produit dans cette note.",
        "en": "General heritage framework; no 3D model of an actual object produced in this note."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "European Commission — Basic principles and tips for 3D digitisation of cultural heritage",
          "url": "https://digital-strategy.ec.europa.eu/en/library/basic-principles-and-tips-3d-digitisation-cultural-heritage"
        },
        {
          "title": "European Commission — Study on quality in 3D digitisation of tangible cultural heritage",
          "url": "https://digital-strategy.ec.europa.eu/en/library/study-quality-3d-digitisation-tangible-cultural-heritage"
        }
      ]
    },
    {
      "id": "lf-not-041-1",
      "document": "LF-NOT-041",
      "route": "notes/banc-essai-integrite",
      "anchor": "part-1",
      "title": {
        "fr": "Référentiel",
        "en": "Reference standard"
      },
      "topic": {
        "fr": "Banc d’essai d’intégrité numérique",
        "en": "Digital integrity test bench"
      },
      "text": {
        "fr": "Le programme CAVP du NIST propose des vecteurs pour vérifier de manière informelle les implémentations de fonctions de hachage. Un vecteur fixe permet de comparer un résultat à une valeur attendue indépendante du calcul testé.",
        "en": "NIST CAVP provides vectors for informal testing of hash-function implementations. A fixed vector permits comparison with an expected value independent of the tested calculation."
      },
      "limits": {
        "fr": "Contrôle d’un vecteur standard, pas un audit de DÆMON.",
        "en": "Check of a standard vector, not a DÆMON audit."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — Secure Hashing, Cryptographic Algorithm Validation Program",
          "url": "https://csrc.nist.gov/Projects/cryptographic-algorithm-validation-program/Secure-Hashing"
        }
      ]
    },
    {
      "id": "lf-not-041-2",
      "document": "LF-NOT-041",
      "route": "notes/banc-essai-integrite",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-001",
        "en": "Case LF-LAB-001"
      },
      "topic": {
        "fr": "Banc d’essai d’intégrité numérique",
        "en": "Digital integrity test bench"
      },
      "text": {
        "fr": "Le banc utilise SHA-256 sur les trois octets ASCII abc. La valeur de référence est ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad. La comparaison est stricte ; aucun encodage ni saut de ligne implicite n’est ajouté.",
        "en": "The bench uses SHA-256 over the three ASCII bytes abc. The reference value is ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad. Comparison is exact; no implicit encoding or newline is added."
      },
      "limits": {
        "fr": "Contrôle d’un vecteur standard, pas un audit de DÆMON.",
        "en": "Check of a standard vector, not a DÆMON audit."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — Secure Hashing, Cryptographic Algorithm Validation Program",
          "url": "https://csrc.nist.gov/Projects/cryptographic-algorithm-validation-program/Secure-Hashing"
        }
      ]
    },
    {
      "id": "lf-not-041-3",
      "document": "LF-NOT-041",
      "route": "notes/banc-essai-integrite",
      "anchor": "part-3",
      "title": {
        "fr": "Interprétation",
        "en": "Interpretation"
      },
      "topic": {
        "fr": "Banc d’essai d’intégrité numérique",
        "en": "Digital integrity test bench"
      },
      "text": {
        "fr": "La réussite atteste uniquement que l’appel de bibliothèque reproduit cette valeur de référence. Elle ne démontre ni sécurité générale, ni conformité certifiée, ni authenticité d’un document. Le code et le rapport sont accessibles dans le laboratoire.",
        "en": "Success only establishes that the library call reproduces this reference value. It demonstrates neither general security, certified compliance nor document authenticity. Code and report are available in the lab."
      },
      "limits": {
        "fr": "Contrôle d’un vecteur standard, pas un audit de DÆMON.",
        "en": "Check of a standard vector, not a DÆMON audit."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-042-1",
      "document": "LF-NOT-042",
      "route": "notes/artefacts-reproductibles",
      "anchor": "part-1",
      "title": {
        "fr": "Dossier de calcul",
        "en": "Computational package"
      },
      "topic": {
        "fr": "Artefacts logiciels et résultats reproductibles",
        "en": "Software artifacts and reproducible results"
      },
      "text": {
        "fr": "Les recommandations ACM relatives aux artefacts distinguent leur disponibilité et leur évaluation. Pour une expérience numérique, une recette de calcul ne suffit pas : conserver les données, le code, la version de l’environnement et les résultats attendus.",
        "en": "ACM artifact recommendations distinguish availability and evaluation. For a numerical experiment, a recipe alone is insufficient: preserve data, code, environment version and expected outputs."
      },
      "limits": {
        "fr": "Test de sérialisation restreint ; aucune certification ni évaluation ACM revendiquée.",
        "en": "Restricted serialization test; no certification or ACM evaluation claimed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "ACM SIGCOMM 2026 — Artifact Evaluation",
          "url": "https://conferences.sigcomm.org/sigcomm/2026/artifacts/"
        }
      ]
    },
    {
      "id": "lf-not-042-2",
      "document": "LF-NOT-042",
      "route": "notes/artefacts-reproductibles",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-002",
        "en": "Case LF-LAB-002"
      },
      "topic": {
        "fr": "Artefacts logiciels et résultats reproductibles",
        "en": "Software artifacts and reproducible results"
      },
      "text": {
        "fr": "Deux dictionnaires fictifs contenant les mêmes paires clé-valeur dans des ordres différents doivent produire la même représentation JSON avec les options fixées dans le programme. La chaîne attendue est {\"a\":1,\"b\":2}. Le test porte sur ce format local limité, et non sur la conformité au RFC 8785.",
        "en": "Two fictional dictionaries containing identical key-value pairs in different orders must produce the same JSON representation with the program’s fixed options. The expected string is {\"a\":1,\"b\":2}. The test concerns this limited local format, not RFC 8785 conformance."
      },
      "limits": {
        "fr": "Test de sérialisation restreint ; aucune certification ni évaluation ACM revendiquée.",
        "en": "Restricted serialization test; no certification or ACM evaluation claimed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-042-3",
      "document": "LF-NOT-042",
      "route": "notes/artefacts-reproductibles",
      "anchor": "part-3",
      "title": {
        "fr": "Échec explicite",
        "en": "Explicit failure"
      },
      "topic": {
        "fr": "Artefacts logiciels et résultats reproductibles",
        "en": "Software artifacts and reproducible results"
      },
      "text": {
        "fr": "Le laboratoire compare résultats observés et attendus, enregistre leur statut et l’empreinte du code. Un échec entraîne un code de sortie non nul et bloque la génération du site. Une réexécution réussie ne constitue pas une reproduction indépendante tant qu’elle utilise la même implémentation.",
        "en": "The laboratory compares observed and expected results, records status and the source hash. Failure produces a nonzero exit status and blocks site generation. A successful rerun does not constitute independent replication while using the same implementation."
      },
      "limits": {
        "fr": "Test de sérialisation restreint ; aucune certification ni évaluation ACM revendiquée.",
        "en": "Restricted serialization test; no certification or ACM evaluation claimed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "ACM SIGCOMM 2026 — Artifact Evaluation",
          "url": "https://conferences.sigcomm.org/sigcomm/2026/artifacts/"
        }
      ]
    },
    {
      "id": "lf-not-043-1",
      "document": "LF-NOT-043",
      "route": "notes/bibliometrie-distributions",
      "anchor": "part-1",
      "title": {
        "fr": "Unité et contexte",
        "en": "Unit and context"
      },
      "topic": {
        "fr": "Bibliométrie : distributions de citations et indicateurs",
        "en": "Bibliometrics: citation distributions and indicators"
      },
      "text": {
        "fr": "OpenAlex décrit les publications et leurs relations de citation. Les comptes dépendent de la couverture du registre, de la date d’extraction et du type de document. Le manifeste de Leiden recommande de contextualiser les indicateurs plutôt que de remplacer le jugement scientifique par un chiffre.",
        "en": "OpenAlex describes publications and citation relationships. Counts depend on database coverage, extraction date and document type. The Leiden Manifesto recommends contextualizing indicators rather than replacing scientific judgment with a number."
      },
      "limits": {
        "fr": "Corpus intégralement fictif ; aucun classement d’auteur, laboratoire ou institution.",
        "en": "Entirely fictional corpus; no ranking of authors, laboratories or institutions."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenAlex — Works",
          "url": "https://help.openalex.org/data/works/"
        },
        {
          "title": "OpenAlex — Citations",
          "url": "https://help.openalex.org/data/works/citations/"
        },
        {
          "title": "Hicks et al. (2015), The Leiden Manifesto for research metrics",
          "url": "https://www.nature.com/articles/520429a"
        }
      ]
    },
    {
      "id": "lf-not-043-2",
      "document": "LF-NOT-043",
      "route": "notes/bibliometrie-distributions",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-003",
        "en": "Case LF-LAB-003"
      },
      "topic": {
        "fr": "Bibliométrie : distributions de citations et indicateurs",
        "en": "Bibliometrics: citation distributions and indicators"
      },
      "text": {
        "fr": "Les cinq comptes fictifs 0, 1, 2, 3 et 24 totalisent 30 citations. Leur moyenne vaut 6 et leur médiane 2. La valeur extrême modifie fortement la moyenne. Le banc vérifie ces trois résultats sur les données fournies.",
        "en": "The five fictional counts 0, 1, 2, 3 and 24 total 30 citations. Their mean is 6 and median 2. The extreme value strongly affects the mean. The bench checks these three results on the supplied data."
      },
      "limits": {
        "fr": "Corpus intégralement fictif ; aucun classement d’auteur, laboratoire ou institution.",
        "en": "Entirely fictional corpus; no ranking of authors, laboratories or institutions."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-043-3",
      "document": "LF-NOT-043",
      "route": "notes/bibliometrie-distributions",
      "anchor": "part-3",
      "title": {
        "fr": "Lecture responsable",
        "en": "Responsible interpretation"
      },
      "topic": {
        "fr": "Bibliométrie : distributions de citations et indicateurs",
        "en": "Bibliometrics: citation distributions and indicators"
      },
      "text": {
        "fr": "Comparer des corpus de disciplines ou d’années différentes nécessite de tenir compte des pratiques de publication et de citation. Une distribution de citations ne démontre pas la qualité, la validité ou la valeur industrielle des travaux cités.",
        "en": "Comparing corpora across fields or years requires accounting for publication and citation practices. A citation distribution does not establish quality, validity or industrial value of cited work."
      },
      "limits": {
        "fr": "Corpus intégralement fictif ; aucun classement d’auteur, laboratoire ou institution.",
        "en": "Entirely fictional corpus; no ranking of authors, laboratories or institutions."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Hicks et al. (2015), The Leiden Manifesto for research metrics",
          "url": "https://www.nature.com/articles/520429a"
        }
      ]
    },
    {
      "id": "lf-not-044-1",
      "document": "LF-NOT-044",
      "route": "notes/scientometrie-identifiants",
      "anchor": "part-1",
      "title": {
        "fr": "Identifiants",
        "en": "Identifiers"
      },
      "topic": {
        "fr": "Scientométrie : identifiants, doublons et couverture",
        "en": "Scientometrics: identifiers, duplicates and coverage"
      },
      "text": {
        "fr": "Une publication peut avoir plusieurs manifestations et plusieurs notices. Un identifiant stable du registre est utile pour dédoublonner les occurrences d’une même notice, mais il ne garantit pas l’équivalence de différentes versions d’un travail.",
        "en": "A publication may have several manifestations and records. A stable database identifier helps deduplicate repeated occurrences of one record, but does not guarantee equivalence across versions of a work."
      },
      "limits": {
        "fr": "Jeu de données fictif ; aucune collecte massive ni mesure d’une organisation réelle.",
        "en": "Fictional dataset; no bulk collection or measurement of a real organization."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenAlex — Works",
          "url": "https://help.openalex.org/data/works/"
        }
      ]
    },
    {
      "id": "lf-not-044-2",
      "document": "LF-NOT-044",
      "route": "notes/scientometrie-identifiants",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-004",
        "en": "Case LF-LAB-004"
      },
      "topic": {
        "fr": "Scientométrie : identifiants, doublons et couverture",
        "en": "Scientometrics: identifiers, duplicates and coverage"
      },
      "text": {
        "fr": "Le corpus fictif contient les identifiants A, B, A et C. Le nombre d’occurrences est 4 ; le nombre d’identifiants distincts est 3 et le doublon supplémentaire représente une occurrence. Cette règle ne fusionne aucune notice sur la base de titres ressemblants.",
        "en": "The fictional corpus contains identifiers A, B, A and C. There are four occurrences, three distinct identifiers and one duplicate occurrence. This rule does not merge records based on similar titles."
      },
      "limits": {
        "fr": "Jeu de données fictif ; aucune collecte massive ni mesure d’une organisation réelle.",
        "en": "Fictional dataset; no bulk collection or measurement of a real organization."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-044-3",
      "document": "LF-NOT-044",
      "route": "notes/scientometrie-identifiants",
      "anchor": "part-3",
      "title": {
        "fr": "Traçabilité",
        "en": "Traceability"
      },
      "topic": {
        "fr": "Scientométrie : identifiants, doublons et couverture",
        "en": "Scientometrics: identifiers, duplicates and coverage"
      },
      "text": {
        "fr": "Conserver les identifiants d’origine et la règle de transformation. Les métadonnées manquantes doivent rester explicites. Une déduplication sur un identifiant ne démontre pas l’exhaustivité d’une bibliographie ni la circulation réelle des connaissances.",
        "en": "Preserve original identifiers and the transformation rule. Missing metadata must remain explicit. Identifier deduplication demonstrates neither bibliographic completeness nor actual knowledge circulation."
      },
      "limits": {
        "fr": "Jeu de données fictif ; aucune collecte massive ni mesure d’une organisation réelle.",
        "en": "Fictional dataset; no bulk collection or measurement of a real organization."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenAlex — Works",
          "url": "https://help.openalex.org/data/works/"
        },
        {
          "title": "Hicks et al. (2015), The Leiden Manifesto for research metrics",
          "url": "https://www.nature.com/articles/520429a"
        }
      ]
    },
    {
      "id": "lf-not-045-1",
      "document": "LF-NOT-045",
      "route": "notes/incertitude-covariance",
      "anchor": "part-1",
      "title": {
        "fr": "Modèle de mesure",
        "en": "Measurement model"
      },
      "topic": {
        "fr": "Propagation d’incertitude et covariance",
        "en": "Uncertainty propagation and covariance"
      },
      "text": {
        "fr": "Pour une somme y=x₁+x₂, la variance vaut u₁²+u₂²+2cov(x₁,x₂). Le GUM décrit l’expression de l’incertitude et les conditions du calcul. Une hypothèse d’indépendance doit être justifiée par le contexte de mesure.",
        "en": "For a sum y=x₁+x₂, variance equals u₁²+u₂²+2cov(x₁,x₂). The GUM describes expression of uncertainty and calculation conditions. An independence assumption must be justified by the measurement context."
      },
      "limits": {
        "fr": "Exemple de thermométrie fictive ; aucune reconstruction d’une observation UAP.",
        "en": "Fictional thermometry example; no reconstruction of a UAP observation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "JCGM 100:2008 — Guide to the Expression of Uncertainty in Measurement",
          "url": "https://doi.org/10.59161/JCGM100-2008E"
        }
      ]
    },
    {
      "id": "lf-not-045-2",
      "document": "LF-NOT-045",
      "route": "notes/incertitude-covariance",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-005",
        "en": "Case LF-LAB-005"
      },
      "topic": {
        "fr": "Propagation d’incertitude et covariance",
        "en": "Uncertainty propagation and covariance"
      },
      "text": {
        "fr": "Avec deux incertitudes-types fictives de 0,3 K et 0,4 K, indépendantes, la variance composée est 0,25 K². Avec un coefficient de corrélation 0,5, elle devient 0,37 K². Le programme utilise des fractions exactes et compare les deux variances aux références 1/4 et 37/100.",
        "en": "With fictional standard uncertainties of 0.3 K and 0.4 K, independent, combined variance is 0.25 K². With a correlation coefficient of 0.5, it becomes 0.37 K². The program uses exact fractions and checks both variances against references 1/4 and 37/100."
      },
      "limits": {
        "fr": "Exemple de thermométrie fictive ; aucune reconstruction d’une observation UAP.",
        "en": "Fictional thermometry example; no reconstruction of a UAP observation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-045-3",
      "document": "LF-NOT-045",
      "route": "notes/incertitude-covariance",
      "anchor": "part-3",
      "title": {
        "fr": "Portée",
        "en": "Scope"
      },
      "topic": {
        "fr": "Propagation d’incertitude et covariance",
        "en": "Uncertainty propagation and covariance"
      },
      "text": {
        "fr": "Le calcul vérifie une formule sur deux cas connus. Il ne valide ni le choix du modèle de mesure, ni une distribution réelle, ni un instrument. Les données originales et la justification des covariances restent nécessaires pour une mesure réelle.",
        "en": "The calculation checks a formula on two known cases. It validates neither measurement-model selection, a real distribution nor an instrument. Original data and justification of covariances remain necessary for real measurement."
      },
      "limits": {
        "fr": "Exemple de thermométrie fictive ; aucune reconstruction d’une observation UAP.",
        "en": "Fictional thermometry example; no reconstruction of a UAP observation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "JCGM 100:2008 — Guide to the Expression of Uncertainty in Measurement",
          "url": "https://doi.org/10.59161/JCGM100-2008E"
        }
      ]
    },
    {
      "id": "lf-not-046-1",
      "document": "LF-NOT-046",
      "route": "notes/residus-comparaison-modeles",
      "anchor": "part-1",
      "title": {
        "fr": "Résidus",
        "en": "Residuals"
      },
      "topic": {
        "fr": "Résidus et comparaison de modèles scientifiques",
        "en": "Residuals and scientific model comparison"
      },
      "text": {
        "fr": "Un résidu est la différence entre une observation et la prédiction correspondante. Le manuel statistique du NIST souligne l’intérêt de leur analyse graphique pour examiner la pertinence d’un modèle. Une seule erreur moyenne ne révèle pas toutes les structures des écarts.",
        "en": "A residual is the difference between an observation and the corresponding prediction. NIST's statistics handbook emphasizes graphical residual analysis for examining model adequacy. A single average error cannot reveal every residual pattern."
      },
      "limits": {
        "fr": "Série numérique fictive ; aucune conclusion sur l’origine d’un événement réel.",
        "en": "Fictional numerical series; no conclusion about the origin of a real event."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — How can I tell if a model fits my data?",
          "url": "https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm"
        }
      ]
    },
    {
      "id": "lf-not-046-2",
      "document": "LF-NOT-046",
      "route": "notes/residus-comparaison-modeles",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-006",
        "en": "Case LF-LAB-006"
      },
      "topic": {
        "fr": "Résidus et comparaison de modèles scientifiques",
        "en": "Residuals and scientific model comparison"
      },
      "text": {
        "fr": "Pour les observations fictives 2, 4, 6, le modèle A prédit 2, 3, 6 et le modèle B prédit 1, 3, 5. Les erreurs quadratiques moyennes valent respectivement 1/3 et 1. Le calcul est effectué en fractions exactes ; le modèle A présente une erreur plus faible sur ce jeu uniquement.",
        "en": "For fictional observations 2, 4, 6, model A predicts 2, 3, 6 and model B predicts 1, 3, 5. Mean squared errors are respectively 1/3 and 1. The computation uses exact fractions; model A has lower error on this dataset only."
      },
      "limits": {
        "fr": "Série numérique fictive ; aucune conclusion sur l’origine d’un événement réel.",
        "en": "Fictional numerical series; no conclusion about the origin of a real event."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-046-3",
      "document": "LF-NOT-046",
      "route": "notes/residus-comparaison-modeles",
      "anchor": "part-3",
      "title": {
        "fr": "Validation externe",
        "en": "External validation"
      },
      "topic": {
        "fr": "Résidus et comparaison de modèles scientifiques",
        "en": "Residuals and scientific model comparison"
      },
      "text": {
        "fr": "Un modèle peut présenter une faible erreur sur des données utilisées pour l’ajuster sans généraliser à de nouvelles observations. Prévoir des contrôles indépendants et documenter les critères de comparaison, les résidus et les incertitudes. Le modèle le mieux ajusté n’est pas nécessairement une explication causale correcte.",
        "en": "A model can have low error on fitting data without generalizing to new observations. Use independent checks and document comparison criteria, residuals and uncertainties. The best-fitting model is not necessarily a correct causal explanation."
      },
      "limits": {
        "fr": "Série numérique fictive ; aucune conclusion sur l’origine d’un événement réel.",
        "en": "Fictional numerical series; no conclusion about the origin of a real event."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — How can I tell if a model fits my data?",
          "url": "https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm"
        }
      ]
    },
    {
      "id": "lf-not-047-1",
      "document": "LF-NOT-047",
      "route": "notes/metrologie-patrimoniale-echelle",
      "anchor": "part-1",
      "title": {
        "fr": "Qualité géométrique",
        "en": "Geometric quality"
      },
      "topic": {
        "fr": "Métrologie patrimoniale et contrôle d’échelle",
        "en": "Heritage metrology and scale checks"
      },
      "text": {
        "fr": "Les principes européens de numérisation patrimoniale associent la qualité à l’exactitude, à la résolution, aux métadonnées et à l’objectif de documentation. Le contrôle d’échelle est un élément distinct de la qualité visuelle du modèle.",
        "en": "European heritage digitization principles link quality to accuracy, resolution, metadata and documentation objectives. Scale checking is distinct from a model's visual quality."
      },
      "limits": {
        "fr": "Mire virtuelle générique ; aucune caractérisation d’un fouet ou d’une pièce réelle.",
        "en": "Generic virtual chart; no characterization of a whip or actual artifact."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "European Commission — Basic principles and tips for 3D digitisation of cultural heritage",
          "url": "https://digital-strategy.ec.europa.eu/en/library/basic-principles-and-tips-3d-digitisation-cultural-heritage"
        }
      ]
    },
    {
      "id": "lf-not-047-2",
      "document": "LF-NOT-047",
      "route": "notes/metrologie-patrimoniale-echelle",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-007",
        "en": "Case LF-LAB-007"
      },
      "topic": {
        "fr": "Métrologie patrimoniale et contrôle d’échelle",
        "en": "Heritage metrology and scale checks"
      },
      "text": {
        "fr": "Dans une mire plane virtuelle, une longueur de référence de 50 mm couvre 250 pixels. Le facteur vaut 1/5 mm par pixel ; un segment fictif de 125 pixels représente alors 25 mm sous les hypothèses d’échelle uniforme. Le banc vérifie ces valeurs exactes.",
        "en": "In a virtual planar chart, a 50 mm reference length spans 250 pixels. The factor is 1/5 mm per pixel; a fictional 125-pixel segment then represents 25 mm assuming uniform scale. The bench checks these exact values."
      },
      "limits": {
        "fr": "Mire virtuelle générique ; aucune caractérisation d’un fouet ou d’une pièce réelle.",
        "en": "Generic virtual chart; no characterization of a whip or actual artifact."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-047-3",
      "document": "LF-NOT-047",
      "route": "notes/metrologie-patrimoniale-echelle",
      "anchor": "part-3",
      "title": {
        "fr": "Limites de la projection",
        "en": "Projection limits"
      },
      "topic": {
        "fr": "Métrologie patrimoniale et contrôle d’échelle",
        "en": "Heritage metrology and scale checks"
      },
      "text": {
        "fr": "Une conversion pixels–longueur n’est valable que pour les conditions géométriques établies, notamment le plan de référence. Perspective, déformation de l’objectif et échelle non uniforme peuvent invalider une mesure. Une image seule ne constitue pas une calibration.",
        "en": "Pixel-to-length conversion is valid only under established geometry, including the reference plane. Perspective, lens distortion and nonuniform scale can invalidate a measurement. An image alone is not calibration."
      },
      "limits": {
        "fr": "Mire virtuelle générique ; aucune caractérisation d’un fouet ou d’une pièce réelle.",
        "en": "Generic virtual chart; no characterization of a whip or actual artifact."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "European Commission — Basic principles and tips for 3D digitisation of cultural heritage",
          "url": "https://digital-strategy.ec.europa.eu/en/library/basic-principles-and-tips-3d-digitisation-cultural-heritage"
        },
        {
          "title": "JCGM 100:2008 — Guide to the Expression of Uncertainty in Measurement",
          "url": "https://doi.org/10.59161/JCGM100-2008E"
        }
      ]
    },
    {
      "id": "lf-not-048-1",
      "document": "LF-NOT-048",
      "route": "notes/jumeaux-numeriques-conservation",
      "anchor": "part-1",
      "title": {
        "fr": "Modèle et archive",
        "en": "Model and archive"
      },
      "topic": {
        "fr": "Jumeaux numériques de conservation et comparaison temporelle",
        "en": "Conservation digital twins and temporal comparison"
      },
      "text": {
        "fr": "Un modèle numérique figé représente un état documenté ; un jumeau numérique suppose une relation entretenue avec un objet ou système observé. Pour la conservation, conserver les versions, les données d’acquisition et leurs métadonnées, ainsi que l’indication des éléments reconstruits.",
        "en": "A static digital model represents a documented state; a digital twin implies a maintained relationship with an observed object or system. For conservation, retain versions, acquisition data and metadata, and identify reconstructed elements."
      },
      "limits": {
        "fr": "Données fictives ; aucun jumeau connecté, diagnostic patrimonial ou essai physique effectué.",
        "en": "Fictional data; no connected twin, heritage diagnosis or physical test performed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "European Commission — Basic principles and tips for 3D digitisation of cultural heritage",
          "url": "https://digital-strategy.ec.europa.eu/en/library/basic-principles-and-tips-3d-digitisation-cultural-heritage"
        }
      ]
    },
    {
      "id": "lf-not-048-2",
      "document": "LF-NOT-048",
      "route": "notes/jumeaux-numeriques-conservation",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-008",
        "en": "Case LF-LAB-008"
      },
      "topic": {
        "fr": "Jumeaux numériques de conservation et comparaison temporelle",
        "en": "Conservation digital twins and temporal comparison"
      },
      "text": {
        "fr": "Deux séries de trois mesures fictives d’un bloc patrimonial générique, [10, 20, 30] et [10, 21, 29] mm, donnent des écarts signés [0, 1, −1] mm. Leur écart absolu maximal est 1 mm. Le calcul ne permet pas de décider si une évolution réelle est significative sans budget d’incertitude.",
        "en": "Two series of three fictional measurements of a generic heritage block, [10, 20, 30] and [10, 21, 29] mm, yield signed differences [0, 1, −1] mm. Their maximum absolute difference is 1 mm. The calculation cannot determine whether a real change is significant without an uncertainty budget."
      },
      "limits": {
        "fr": "Données fictives ; aucun jumeau connecté, diagnostic patrimonial ou essai physique effectué.",
        "en": "Fictional data; no connected twin, heritage diagnosis or physical test performed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-048-3",
      "document": "LF-NOT-048",
      "route": "notes/jumeaux-numeriques-conservation",
      "anchor": "part-3",
      "title": {
        "fr": "Conservation responsable",
        "en": "Responsible conservation"
      },
      "topic": {
        "fr": "Jumeaux numériques de conservation et comparaison temporelle",
        "en": "Conservation digital twins and temporal comparison"
      },
      "text": {
        "fr": "Les comparaisons temporelles doivent porter sur les mêmes grandeurs et des conditions compatibles. Préserver les données de référence plutôt que remplacer silencieusement le modèle précédent. Une variation numérique peut résulter de l’acquisition et non de l’état matériel de l’objet.",
        "en": "Temporal comparisons must concern identical quantities and compatible conditions. Preserve reference data rather than silently replacing the preceding model. Numerical variation may arise from acquisition rather than the physical condition of the object."
      },
      "limits": {
        "fr": "Données fictives ; aucun jumeau connecté, diagnostic patrimonial ou essai physique effectué.",
        "en": "Fictional data; no connected twin, heritage diagnosis or physical test performed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "European Commission — Basic principles and tips for 3D digitisation of cultural heritage",
          "url": "https://digital-strategy.ec.europa.eu/en/library/basic-principles-and-tips-3d-digitisation-cultural-heritage"
        },
        {
          "title": "JCGM 100:2008 — Guide to the Expression of Uncertainty in Measurement",
          "url": "https://doi.org/10.59161/JCGM100-2008E"
        }
      ]
    },
    {
      "id": "lf-not-049-1",
      "document": "LF-NOT-049",
      "route": "notes/profilage-comptage-operations",
      "anchor": "part-1",
      "title": {
        "fr": "Instrumentation",
        "en": "Instrumentation"
      },
      "topic": {
        "fr": "Profilage logiciel et comptage des opérations",
        "en": "Software profiling and operation counts"
      },
      "text": {
        "fr": "Un profileur déterministe de Python enregistre les appels et leur durée. Le coût du profileur lui-même doit être distingué de celui du programme. Compter une opération explicitement définie offre un contrôle indépendant des fluctuations de l'horloge.",
        "en": "A deterministic Python profiler records calls and timing. Profiler overhead must be distinguished from program cost. Counting an explicitly defined operation provides a check independent of clock fluctuations."
      },
      "limits": {
        "fr": "Comptage pédagogique ; pas de benchmark de performance de DÆMON.",
        "en": "Educational operation counting; no DÆMON performance benchmark."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Python — The Python Profilers",
          "url": "https://docs.python.org/3.10/library/profile.html"
        },
        {
          "title": "Python — timeit",
          "url": "https://docs.python.org/3/library/timeit.html"
        }
      ]
    },
    {
      "id": "lf-not-049-2",
      "document": "LF-NOT-049",
      "route": "notes/profilage-comptage-operations",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-009",
        "en": "Case LF-LAB-009"
      },
      "topic": {
        "fr": "Profilage logiciel et comptage des opérations",
        "en": "Software profiling and operation counts"
      },
      "text": {
        "fr": "Le banc compte les additions d'une somme itérative des entiers de 1 à n, pour n=4, 8 et 16. Les nombres d'additions attendus sont 4, 8 et 16 et les sommes 10, 36 et 136. Le compteur est incrémenté au moment de chaque addition.",
        "en": "The bench counts additions in an iterative sum of integers 1 through n, for n=4, 8 and 16. Expected addition counts are 4, 8 and 16 and sums are 10, 36 and 136. The counter increments at each addition."
      },
      "limits": {
        "fr": "Comptage pédagogique ; pas de benchmark de performance de DÆMON.",
        "en": "Educational operation counting; no DÆMON performance benchmark."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-049-3",
      "document": "LF-NOT-049",
      "route": "notes/profilage-comptage-operations",
      "anchor": "part-3",
      "title": {
        "fr": "Interprétation",
        "en": "Interpretation"
      },
      "topic": {
        "fr": "Profilage logiciel et comptage des opérations",
        "en": "Software profiling and operation counts"
      },
      "text": {
        "fr": "Le nombre d'additions décrit cette implémentation et non les instructions exécutées par le processeur. Pour mesurer la durée, répéter les essais dans un environnement documenté et publier les valeurs brutes. Les temps ne doivent pas être comparés à une constante universelle.",
        "en": "Addition count describes this implementation rather than processor instructions. To measure duration, repeat trials in a documented environment and publish raw values. Timings should not be compared to a universal constant."
      },
      "limits": {
        "fr": "Comptage pédagogique ; pas de benchmark de performance de DÆMON.",
        "en": "Educational operation counting; no DÆMON performance benchmark."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Python — The Python Profilers",
          "url": "https://docs.python.org/3.10/library/profile.html"
        }
      ]
    },
    {
      "id": "lf-not-050-1",
      "document": "LF-NOT-050",
      "route": "notes/validation-arithmetique-exacte",
      "anchor": "part-1",
      "title": {
        "fr": "Modèle",
        "en": "Model"
      },
      "topic": {
        "fr": "Complexité empirique et validation arithmétique",
        "en": "Empirical complexity and arithmetic validation"
      },
      "text": {
        "fr": "Une boucle imbriquée parcourant toutes les paires d'indices d'un carré de côté n effectue n² visites. Cette quantité peut être comparée à une référence analytique. Les profils temporels dépendent cependant de l'environnement et de l'instrumentation.",
        "en": "Nested loops visiting all index pairs of an n-by-n square perform n² visits. This count can be compared with an analytical reference. Timing profiles nevertheless depend on environment and instrumentation."
      },
      "limits": {
        "fr": "Boucles pédagogiques, sans mesure de consommation ou capacité industrielle.",
        "en": "Teaching loops, without energy or industrial capacity measurement."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Python — timeit",
          "url": "https://docs.python.org/3/library/timeit.html"
        }
      ]
    },
    {
      "id": "lf-not-050-2",
      "document": "LF-NOT-050",
      "route": "notes/validation-arithmetique-exacte",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-010",
        "en": "Case LF-LAB-010"
      },
      "topic": {
        "fr": "Complexité empirique et validation arithmétique",
        "en": "Empirical complexity and arithmetic validation"
      },
      "text": {
        "fr": "Pour n=3, 6 et 12, le compteur attendu vaut 9, 36 et 144. Doubler n multiplie le nombre de visites par quatre. Le programme utilise un comptage effectif des passages, non un calcul direct de n² comme résultat observé.",
        "en": "For n=3, 6 and 12, expected counts are 9, 36 and 144. Doubling n quadruples visits. The program counts actual loop iterations rather than directly calculating n² as its observed result."
      },
      "limits": {
        "fr": "Boucles pédagogiques, sans mesure de consommation ou capacité industrielle.",
        "en": "Teaching loops, without energy or industrial capacity measurement."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-050-3",
      "document": "LF-NOT-050",
      "route": "notes/validation-arithmetique-exacte",
      "anchor": "part-3",
      "title": {
        "fr": "Limites empiriques",
        "en": "Empirical limitations"
      },
      "topic": {
        "fr": "Complexité empirique et validation arithmétique",
        "en": "Empirical complexity and arithmetic validation"
      },
      "text": {
        "fr": "Quelques tailles de données ne démontrent pas à elles seules une loi asymptotique. Un chronométrage distinct peut être exécuté avec timeit, en précisant répétitions et plateforme. L'échec d'un contrôle fonctionnel doit rester distinct d'une variation de durée.",
        "en": "A few input sizes do not prove an asymptotic law on their own. Separate timings may be run with timeit, specifying repetitions and platform. Functional check failures must remain distinct from timing variation."
      },
      "limits": {
        "fr": "Boucles pédagogiques, sans mesure de consommation ou capacité industrielle.",
        "en": "Teaching loops, without energy or industrial capacity measurement."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Python — timeit",
          "url": "https://docs.python.org/3/library/timeit.html"
        }
      ]
    },
    {
      "id": "lf-not-051-1",
      "document": "LF-NOT-051",
      "route": "notes/series-temporelles-publications",
      "anchor": "part-1",
      "title": {
        "fr": "Date et précision",
        "en": "Date and precision"
      },
      "topic": {
        "fr": "Séries temporelles des publications",
        "en": "Publication time series"
      },
      "text": {
        "fr": "OpenAlex distingue notamment la date de publication et sa précision. Une date complétée par défaut ne doit pas être interprétée comme un jour attesté. Conserver la précision d'origine permet d'éviter une chronologie artificiellement détaillée.",
        "en": "OpenAlex distinguishes publication date and its precision. A default-filled date should not be interpreted as a documented day. Retaining original precision avoids artificially detailed chronology."
      },
      "limits": {
        "fr": "Corpus fictif, aucune collecte de publications réelles.",
        "en": "Fictional corpus, no real publication collection."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenAlex — Works attributes",
          "url": "https://help.openalex.org/data/works/attributes/"
        }
      ]
    },
    {
      "id": "lf-not-051-2",
      "document": "LF-NOT-051",
      "route": "notes/series-temporelles-publications",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-011",
        "en": "Case LF-LAB-011"
      },
      "topic": {
        "fr": "Séries temporelles des publications",
        "en": "Publication time series"
      },
      "text": {
        "fr": "Sur six notices fictives datées [2020,2021,2021,2023,2023,null], les effectifs pour 2020 à 2023 sont [1,2,0,2] et une date manque. L'année sans notice est représentée explicitement dans le périmètre fictif.",
        "en": "For six fictional records dated [2020,2021,2021,2023,2023,null], counts from 2020 through 2023 are [1,2,0,2] with one missing date. The year without a record is explicit in the fictional scope."
      },
      "limits": {
        "fr": "Corpus fictif, aucune collecte de publications réelles.",
        "en": "Fictional corpus, no real publication collection."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-051-3",
      "document": "LF-NOT-051",
      "route": "notes/series-temporelles-publications",
      "anchor": "part-3",
      "title": {
        "fr": "Couverture",
        "en": "Coverage"
      },
      "topic": {
        "fr": "Séries temporelles des publications",
        "en": "Publication time series"
      },
      "text": {
        "fr": "Une série doit préciser la fenêtre d'observation et les critères de sélection. Une absence dans une base ne signifie pas absence de publications dans le monde. Une révision des notices peut modifier les résultats.",
        "en": "A series must specify its observation window and selection criteria. Absence from a database does not mean no publications exist worldwide. Record revisions can change results."
      },
      "limits": {
        "fr": "Corpus fictif, aucune collecte de publications réelles.",
        "en": "Fictional corpus, no real publication collection."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenAlex — Works attributes",
          "url": "https://help.openalex.org/data/works/attributes/"
        }
      ]
    },
    {
      "id": "lf-not-052-1",
      "document": "LF-NOT-052",
      "route": "notes/flux-citations-documentaires",
      "anchor": "part-1",
      "title": {
        "fr": "Relation orientée",
        "en": "Directed relation"
      },
      "topic": {
        "fr": "Visualisation des relations de citation",
        "en": "Visualization of citation relationships"
      },
      "text": {
        "fr": "Une citation est une relation documentaire orientée entre deux notices. Les références appariées dans OpenAlex dépendent de la couverture de sa base. Une citation peut signaler une discussion, une critique ou une référence méthodologique.",
        "en": "A citation is a directed documentary relation between two records. Matched references in OpenAlex depend on database coverage. A citation may indicate discussion, criticism or methodological reference."
      },
      "limits": {
        "fr": "Graphe de publications fictives, sans cartographie d'organisations réelles.",
        "en": "Fictional publication graph, without mapping real organizations."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenAlex — Citations",
          "url": "https://help.openalex.org/data/works/citations/"
        }
      ]
    },
    {
      "id": "lf-not-052-2",
      "document": "LF-NOT-052",
      "route": "notes/flux-citations-documentaires",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-012",
        "en": "Case LF-LAB-012"
      },
      "topic": {
        "fr": "Visualisation des relations de citation",
        "en": "Visualization of citation relationships"
      },
      "text": {
        "fr": "Dans un graphe fictif de trois publications A, B, C, les arêtes A→B, A→C, B→C donnent les degrés entrants [0,1,2] et sortants [2,1,0]. Le banc compte les arêtes et construit une matrice d'adjacence binaire.",
        "en": "In a fictional graph of three publications A, B, C, edges A→B, A→C, B→C yield indegrees [0,1,2] and outdegrees [2,1,0]. The bench counts edges and constructs a binary adjacency matrix."
      },
      "limits": {
        "fr": "Graphe de publications fictives, sans cartographie d'organisations réelles.",
        "en": "Fictional publication graph, without mapping real organizations."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-052-3",
      "document": "LF-NOT-052",
      "route": "notes/flux-citations-documentaires",
      "anchor": "part-3",
      "title": {
        "fr": "Prudence",
        "en": "Caution"
      },
      "topic": {
        "fr": "Visualisation des relations de citation",
        "en": "Visualization of citation relationships"
      },
      "text": {
        "fr": "La direction d'une citation n'est pas une mesure de flux matériel ni une preuve de transmission intellectuelle. Les résultats décrivent seulement le graphe observé, à la date et dans le périmètre indiqués.",
        "en": "Citation direction is not a measure of material flow or proof of intellectual transmission. Results describe only the observed graph at the stated date and scope."
      },
      "limits": {
        "fr": "Graphe de publications fictives, sans cartographie d'organisations réelles.",
        "en": "Fictional publication graph, without mapping real organizations."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "OpenAlex — Citations",
          "url": "https://help.openalex.org/data/works/citations/"
        }
      ]
    },
    {
      "id": "lf-not-053-1",
      "document": "LF-NOT-053",
      "route": "notes/spectre-discret-son-synthetique",
      "anchor": "part-1",
      "title": {
        "fr": "Transformée discrète",
        "en": "Discrete transform"
      },
      "topic": {
        "fr": "Analyse spectrale d'un signal sonore synthétique",
        "en": "Spectral analysis of a synthetic audio signal"
      },
      "text": {
        "fr": "La DFT décompose une suite finie en coefficients associés à des fréquences discrètes. Pour une suite réelle, les coefficients possèdent une symétrie conjuguée. Le choix de normalisation doit être explicite.",
        "en": "The DFT decomposes a finite sequence into coefficients associated with discrete frequencies. For a real sequence, coefficients have conjugate symmetry. The normalization choice must be explicit."
      },
      "limits": {
        "fr": "Signal jouet sans données de capteur réel, ni détection ou suivi d'objet.",
        "en": "Toy signal with no real sensor data, object detection or tracking."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "SciPy — Discrete Fourier Transforms",
          "url": "https://docs.scipy.org/doc/scipy/tutorial/fft.html"
        }
      ]
    },
    {
      "id": "lf-not-053-2",
      "document": "LF-NOT-053",
      "route": "notes/spectre-discret-son-synthetique",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-013",
        "en": "Case LF-LAB-013"
      },
      "topic": {
        "fr": "Analyse spectrale d'un signal sonore synthétique",
        "en": "Spectral analysis of a synthetic audio signal"
      },
      "text": {
        "fr": "Le banc utilise une séquence fictive de huit échantillons [1,0,-1,0,1,0,-1,0]. Sa DFT non normalisée présente deux coefficients de module 4 aux indices 2 et 6, les autres étant nuls à la tolérance numérique près. Les modules calculés sont comparés à ces références.",
        "en": "The bench uses a fictional eight-sample sequence [1,0,-1,0,1,0,-1,0]. Its unnormalized DFT has two coefficients of magnitude 4 at indices 2 and 6, with the others zero within numerical tolerance. Computed magnitudes are compared with these references."
      },
      "limits": {
        "fr": "Signal jouet sans données de capteur réel, ni détection ou suivi d'objet.",
        "en": "Toy signal with no real sensor data, object detection or tracking."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-053-3",
      "document": "LF-NOT-053",
      "route": "notes/spectre-discret-son-synthetique",
      "anchor": "part-3",
      "title": {
        "fr": "Portée",
        "en": "Scope"
      },
      "topic": {
        "fr": "Analyse spectrale d'un signal sonore synthétique",
        "en": "Spectral analysis of a synthetic audio signal"
      },
      "text": {
        "fr": "Ce signal périodique artificiel est un contrôle mathématique. Des acquisitions réelles exigeraient de documenter les conditions de mesure, le bruit et les transformations. Une raie spectrale ne démontre pas à elle seule une cause physique.",
        "en": "This artificial periodic signal is a mathematical check. Real recordings would require documentation of measurement conditions, noise and transformations. A spectral line alone does not establish a physical cause."
      },
      "limits": {
        "fr": "Signal jouet sans données de capteur réel, ni détection ou suivi d'objet.",
        "en": "Toy signal with no real sensor data, object detection or tracking."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "SciPy — Discrete Fourier Transforms",
          "url": "https://docs.scipy.org/doc/scipy/tutorial/fft.html"
        }
      ]
    },
    {
      "id": "lf-not-054-1",
      "document": "LF-NOT-054",
      "route": "notes/parseval-validation-spectrale",
      "anchor": "part-1",
      "title": {
        "fr": "Identité",
        "en": "Identity"
      },
      "topic": {
        "fr": "Identité de Parseval et cohérence numérique",
        "en": "Parseval identity and numerical consistency"
      },
      "text": {
        "fr": "Pour une DFT non normalisée de N échantillons, la somme des carrés des modules temporels égale la somme des carrés des modules spectraux divisée par N. Ce contrôle vérifie la cohérence de la normalisation numérique.",
        "en": "For an unnormalized DFT of N samples, the sum of squared time-domain magnitudes equals the sum of squared spectral magnitudes divided by N. This check assesses consistency of numerical normalization."
      },
      "limits": {
        "fr": "Calcul sur données fictives, sans analyse d'un événement UAP.",
        "en": "Calculation on fictional data, without analysis of a UAP event."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "SciPy — Discrete Fourier Transforms",
          "url": "https://docs.scipy.org/doc/scipy/tutorial/fft.html"
        }
      ]
    },
    {
      "id": "lf-not-054-2",
      "document": "LF-NOT-054",
      "route": "notes/parseval-validation-spectrale",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-014",
        "en": "Case LF-LAB-014"
      },
      "topic": {
        "fr": "Identité de Parseval et cohérence numérique",
        "en": "Parseval identity and numerical consistency"
      },
      "text": {
        "fr": "Pour la suite fictive [1,2,3,4], la somme des carrés temporelle vaut 30. La somme spectrale divisée par quatre doit également valoir 30. Les résultats flottants sont comparés avec une tolérance absolue de 10⁻⁹.",
        "en": "For the fictional sequence [1,2,3,4], the time-domain sum of squares is 30. The spectral sum divided by four must also equal 30. Floating-point results are compared with an absolute tolerance of 10⁻⁹."
      },
      "limits": {
        "fr": "Calcul sur données fictives, sans analyse d'un événement UAP.",
        "en": "Calculation on fictional data, without analysis of a UAP event."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-054-3",
      "document": "LF-NOT-054",
      "route": "notes/parseval-validation-spectrale",
      "anchor": "part-3",
      "title": {
        "fr": "Limites",
        "en": "Limits"
      },
      "topic": {
        "fr": "Identité de Parseval et cohérence numérique",
        "en": "Parseval identity and numerical consistency"
      },
      "text": {
        "fr": "La conservation de cette grandeur mathématique ne valide ni une calibration, ni l'origine d'un signal. Elle sert de contrôle interne complémentaire à des vecteurs de référence indépendants.",
        "en": "Conservation of this mathematical quantity validates neither calibration nor signal origin. It is an internal consistency check complementary to independent reference vectors."
      },
      "limits": {
        "fr": "Calcul sur données fictives, sans analyse d'un événement UAP.",
        "en": "Calculation on fictional data, without analysis of a UAP event."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "SciPy — Discrete Fourier Transforms",
          "url": "https://docs.scipy.org/doc/scipy/tutorial/fft.html"
        }
      ]
    },
    {
      "id": "lf-not-055-1",
      "document": "LF-NOT-055",
      "route": "notes/calibration-virtuelle-mire",
      "anchor": "part-1",
      "title": {
        "fr": "Relation affine",
        "en": "Affine relation"
      },
      "topic": {
        "fr": "Calibration virtuelle d'une mire patrimoniale",
        "en": "Virtual calibration of a heritage reference chart"
      },
      "text": {
        "fr": "Une calibration linéaire représente la réponse d'un instrument par une pente et une ordonnée à l'origine. Le NIST décrit le rôle des étalons et de la validation des résidus. Une relation exacte dans une simulation ne constitue pas un étalonnage réel.",
        "en": "Linear calibration represents instrument response by a slope and intercept. NIST describes reference standards and residual validation. An exact relationship in simulation is not real calibration."
      },
      "limits": {
        "fr": "Mire générique sans géométrie d'objet artisanal réel.",
        "en": "Generic chart without geometry of an actual craft object."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — Models for instrument calibration",
          "url": "https://itl.nist.gov/div898/handbook/mpc/section3/mpc361.htm"
        },
        {
          "title": "NIST — Linear Least Squares Regression",
          "url": "https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm"
        }
      ]
    },
    {
      "id": "lf-not-055-2",
      "document": "LF-NOT-055",
      "route": "notes/calibration-virtuelle-mire",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-015",
        "en": "Case LF-LAB-015"
      },
      "topic": {
        "fr": "Calibration virtuelle d'une mire patrimoniale",
        "en": "Virtual calibration of a heritage reference chart"
      },
      "text": {
        "fr": "Sur une mire fictive plane, les valeurs x=[0,1,2,3,4] et y=[2,5,8,11,14] définissent y=3x+2. Le banc calcule par moindres carrés la pente 3, l'ordonnée 2 et les cinq résidus nuls avec des fractions exactes.",
        "en": "On a fictional planar chart, x=[0,1,2,3,4] and y=[2,5,8,11,14] define y=3x+2. The bench computes slope 3, intercept 2 and five zero residuals by least squares using exact fractions."
      },
      "limits": {
        "fr": "Mire générique sans géométrie d'objet artisanal réel.",
        "en": "Generic chart without geometry of an actual craft object."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-055-3",
      "document": "LF-NOT-055",
      "route": "notes/calibration-virtuelle-mire",
      "anchor": "part-3",
      "title": {
        "fr": "Validation indépendante",
        "en": "Independent validation"
      },
      "topic": {
        "fr": "Calibration virtuelle d'une mire patrimoniale",
        "en": "Virtual calibration of a heritage reference chart"
      },
      "text": {
        "fr": "Une mire numérique sert à contrôler le calcul. Un instrument physique nécessite des références appropriées, des répétitions et une estimation d'incertitude. Les résidus nuls d'un exemple construit ne prouvent pas une exactitude absolue.",
        "en": "A digital chart checks computation. A physical instrument requires appropriate references, repetitions and uncertainty estimates. Zero residuals in a constructed example do not prove absolute accuracy."
      },
      "limits": {
        "fr": "Mire générique sans géométrie d'objet artisanal réel.",
        "en": "Generic chart without geometry of an actual craft object."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "NIST — Models for instrument calibration",
          "url": "https://itl.nist.gov/div898/handbook/mpc/section3/mpc361.htm"
        },
        {
          "title": "NIST — Linear Least Squares Regression",
          "url": "https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm"
        }
      ]
    },
    {
      "id": "lf-not-056-1",
      "document": "LF-NOT-056",
      "route": "notes/serie-climatique-conservation",
      "anchor": "part-1",
      "title": {
        "fr": "Suivi",
        "en": "Monitoring"
      },
      "topic": {
        "fr": "Séries climatiques et conservation préventive",
        "en": "Climate series and preventive conservation"
      },
      "text": {
        "fr": "L'Institut canadien de conservation distingue les conditions climatiques et les fluctuations selon les collections. Un relevé doit documenter l'unité, le lieu, la période et les éventuelles données manquantes. La moyenne seule ne décrit pas les variations.",
        "en": "The Canadian Conservation Institute distinguishes climate conditions and fluctuations by collection. Records should document units, location, period and missing data. The mean alone does not describe variation."
      },
      "limits": {
        "fr": "Valeurs fictives, aucune mesure d'environnement réel ni prescription climatique.",
        "en": "Fictional values, no real environmental measurement or climate prescription."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "CCI — Climate guidelines overview",
          "url": "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/climate-guidelines/climate-guidelines-overview.html"
        }
      ]
    },
    {
      "id": "lf-not-056-2",
      "document": "LF-NOT-056",
      "route": "notes/serie-climatique-conservation",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-016",
        "en": "Case LF-LAB-016"
      },
      "topic": {
        "fr": "Séries climatiques et conservation préventive",
        "en": "Climate series and preventive conservation"
      },
      "text": {
        "fr": "Une série fictive d'humidité relative [45,50,null,55,50] donne quatre valeurs disponibles, une donnée absente, une moyenne de 50 % et une amplitude de 10 points de pourcentage. Le programme conserve l'absence au lieu de la remplacer par zéro.",
        "en": "A fictional relative-humidity series [45,50,null,55,50] yields four available values, one missing value, a mean of 50% and a range of 10 percentage points. The program preserves the missing value rather than replacing it with zero."
      },
      "limits": {
        "fr": "Valeurs fictives, aucune mesure d'environnement réel ni prescription climatique.",
        "en": "Fictional values, no real environmental measurement or climate prescription."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-056-3",
      "document": "LF-NOT-056",
      "route": "notes/serie-climatique-conservation",
      "anchor": "part-3",
      "title": {
        "fr": "Interprétation patrimoniale",
        "en": "Heritage interpretation"
      },
      "topic": {
        "fr": "Séries climatiques et conservation préventive",
        "en": "Climate series and preventive conservation"
      },
      "text": {
        "fr": "Ces statistiques ne définissent pas des conditions de stockage recommandées. Le matériau, son état et la durée d'exposition interviennent dans une évaluation de conservation. Une expertise spécifique est nécessaire pour une intervention sur une pièce fragile.",
        "en": "These statistics do not define recommended storage conditions. Material, condition and duration of exposure matter in conservation assessment. Specific expertise is needed for treatment of fragile items."
      },
      "limits": {
        "fr": "Valeurs fictives, aucune mesure d'environnement réel ni prescription climatique.",
        "en": "Fictional values, no real environmental measurement or climate prescription."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "CCI — Climate guidelines overview",
          "url": "https://www.canada.ca/en/conservation-institute/services/preventive-conservation/climate-guidelines/climate-guidelines-overview.html"
        }
      ]
    },
    {
      "id": "lf-not-057-1",
      "document": "LF-NOT-057",
      "route": "notes/validation-croisee-regression",
      "anchor": "part-1",
      "title": {
        "fr": "Contrôles indépendants",
        "en": "Independent checks"
      },
      "topic": {
        "fr": "Validation croisée et tests de régression",
        "en": "Cross-checking and regression tests"
      },
      "text": {
        "fr": "Un calcul peut être contrôlé par une seconde méthode dont les hypothèses sont explicites. Le partage d'une même erreur entre deux implémentations reste possible. L'évaluation d'artefacts ACM distingue disponibilité et vérification indépendante des résultats.",
        "en": "A calculation can be checked by a second method with explicit assumptions. Two implementations may still share an error. ACM artifact evaluation distinguishes availability and independent verification of results."
      },
      "limits": {
        "fr": "Calcul pédagogique ; aucune validation générale de DÆMON.",
        "en": "Educational calculation; no general DÆMON validation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "ACM SIGIR — Artifact Badging",
          "url": "https://sigir.org/general-information/acm-sigir-artifact-badging/"
        }
      ]
    },
    {
      "id": "lf-not-057-2",
      "document": "LF-NOT-057",
      "route": "notes/validation-croisee-regression",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-017",
        "en": "Case LF-LAB-017"
      },
      "topic": {
        "fr": "Validation croisée et tests de régression",
        "en": "Cross-checking and regression tests"
      },
      "text": {
        "fr": "Pour les entiers de 1 à 20, la somme itérative et la formule n(n+1)/2 doivent toutes deux donner 210. Le banc calcule les deux valeurs et les compare à cette référence fixe.",
        "en": "For integers 1 through 20, iterative summation and the formula n(n+1)/2 should both yield 210. The bench computes both values and compares them against this fixed reference."
      },
      "limits": {
        "fr": "Calcul pédagogique ; aucune validation générale de DÆMON.",
        "en": "Educational calculation; no general DÆMON validation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-057-3",
      "document": "LF-NOT-057",
      "route": "notes/validation-croisee-regression",
      "anchor": "part-3",
      "title": {
        "fr": "Régression",
        "en": "Regression"
      },
      "topic": {
        "fr": "Validation croisée et tests de régression",
        "en": "Cross-checking and regression tests"
      },
      "text": {
        "fr": "Conserver les cas antérieurs et leurs critères de réussite lors d'une modification. Un changement voulu de comportement exige une justification et une nouvelle référence versionnée. La réussite de quelques cas ne garantit pas la correction générale d'un logiciel.",
        "en": "Preserve prior cases and their success criteria during changes. Intentional behavior changes require justification and a new versioned reference. Passing a few cases does not establish general software correctness."
      },
      "limits": {
        "fr": "Calcul pédagogique ; aucune validation générale de DÆMON.",
        "en": "Educational calculation; no general DÆMON validation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "ACM SIGIR — Artifact Badging",
          "url": "https://sigir.org/general-information/acm-sigir-artifact-badging/"
        }
      ]
    },
    {
      "id": "lf-not-058-1",
      "document": "LF-NOT-058",
      "route": "notes/tracabilite-calcul-artefacts",
      "anchor": "part-1",
      "title": {
        "fr": "Provenance",
        "en": "Provenance"
      },
      "topic": {
        "fr": "Traçabilité computationnelle et intégrité des artefacts",
        "en": "Computational traceability and artifact integrity"
      },
      "text": {
        "fr": "Un rapport de calcul doit identifier son code, ses données, ses dépendances et ses résultats. La conservation d'une empreinte permet de comparer des octets, mais ne prouve pas l'identité de l'auteur ni l'exactitude scientifique.",
        "en": "A computational report should identify its code, data, dependencies and results. Preserving a digest allows byte comparison but establishes neither authorship nor scientific accuracy."
      },
      "limits": {
        "fr": "Contrôle d'intégrité élémentaire ; pas d'audit cryptographique.",
        "en": "Elementary integrity check; not a cryptographic audit."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "ACM SIGIR — Artifact Badging",
          "url": "https://sigir.org/general-information/acm-sigir-artifact-badging/"
        },
        {
          "title": "Library of Congress — Data Integrity Management",
          "url": "https://www.loc.gov/programs/digital-collections-management/inventory-and-custody/data-integrity-management/"
        }
      ]
    },
    {
      "id": "lf-not-058-2",
      "document": "LF-NOT-058",
      "route": "notes/tracabilite-calcul-artefacts",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-018",
        "en": "Case LF-LAB-018"
      },
      "topic": {
        "fr": "Traçabilité computationnelle et intégrité des artefacts",
        "en": "Computational traceability and artifact integrity"
      },
      "text": {
        "fr": "Le banc compare les empreintes SHA-256 de deux suites d'octets fictives, abc et abd, puis recalcule celle d'abc. Il attend des empreintes différentes pour ces deux entrées et une empreinte identique lors du recalcul.",
        "en": "The bench compares SHA-256 digests of two fictional byte strings, abc and abd, then recomputes the digest of abc. It expects different digests for these two inputs and an identical digest on recomputation."
      },
      "limits": {
        "fr": "Contrôle d'intégrité élémentaire ; pas d'audit cryptographique.",
        "en": "Elementary integrity check; not a cryptographic audit."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-058-3",
      "document": "LF-NOT-058",
      "route": "notes/tracabilite-calcul-artefacts",
      "anchor": "part-3",
      "title": {
        "fr": "Limites",
        "en": "Limits"
      },
      "topic": {
        "fr": "Traçabilité computationnelle et intégrité des artefacts",
        "en": "Computational traceability and artifact integrity"
      },
      "text": {
        "fr": "Une divergence signale que les octets comparés ne correspondent pas à la référence. Une égalité d'empreintes est un indice d'intégrité sous les hypothèses de la fonction ; elle n'est pas une signature. Les rapports doivent conserver les conditions d'exécution.",
        "en": "A mismatch signals that compared bytes do not match the reference. Digest equality is integrity evidence under the hash-function assumptions; it is not a signature. Reports must retain execution conditions."
      },
      "limits": {
        "fr": "Contrôle d'intégrité élémentaire ; pas d'audit cryptographique.",
        "en": "Elementary integrity check; not a cryptographic audit."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Library of Congress — Data Integrity Management",
          "url": "https://www.loc.gov/programs/digital-collections-management/inventory-and-custody/data-integrity-management/"
        }
      ]
    },
    {
      "id": "lf-not-059-1",
      "document": "LF-NOT-059",
      "route": "notes/synthese-bibliometrique-couverture",
      "anchor": "part-1",
      "title": {
        "fr": "Couverture",
        "en": "Coverage"
      },
      "topic": {
        "fr": "Synthèse bibliométrique et couverture documentaire",
        "en": "Bibliometric synthesis and documentary coverage"
      },
      "text": {
        "fr": "Les métadonnées bibliographiques décrivent des objets documentaires et leurs relations. La présence d'un champ ne démontre ni sa validité ni l'exhaustivité du fonds. Le dénominateur doit correspondre à l'ensemble des notices retenues.",
        "en": "Bibliographic metadata describe documentary objects and their relationships. Field presence establishes neither validity nor collection completeness. The denominator must correspond to the included records."
      },
      "limits": {
        "fr": "Données fictives ; aucun indicateur d'institution réelle.",
        "en": "Fictional data; no real institutional indicator."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "DataCite — Connecting to Works",
          "url": "https://support.datacite.org/docs/connecting-to-works"
        }
      ]
    },
    {
      "id": "lf-not-059-2",
      "document": "LF-NOT-059",
      "route": "notes/synthese-bibliometrique-couverture",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-019",
        "en": "Case LF-LAB-019"
      },
      "topic": {
        "fr": "Synthèse bibliométrique et couverture documentaire",
        "en": "Bibliometric synthesis and documentary coverage"
      },
      "text": {
        "fr": "Quatre notices fictives présentent trois titres renseignés et deux dates renseignées. Les taux de présence attendus sont 3/4 et 1/2. Le banc distingue explicitement les champs absents des chaînes non vides.",
        "en": "Four fictional records contain three populated titles and two populated dates. Expected presence rates are 3/4 and 1/2. The bench explicitly distinguishes missing fields from nonempty strings."
      },
      "limits": {
        "fr": "Données fictives ; aucun indicateur d'institution réelle.",
        "en": "Fictional data; no real institutional indicator."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-059-3",
      "document": "LF-NOT-059",
      "route": "notes/synthese-bibliometrique-couverture",
      "anchor": "part-3",
      "title": {
        "fr": "Publication",
        "en": "Publication"
      },
      "topic": {
        "fr": "Synthèse bibliométrique et couverture documentaire",
        "en": "Bibliometric synthesis and documentary coverage"
      },
      "text": {
        "fr": "Présenter les effectifs bruts, la date d'extraction et les règles de sélection. Une comparaison de taux entre corpus hétérogènes demande une harmonisation préalable des définitions.",
        "en": "Present raw counts, extraction dates and selection rules. Comparing rates across heterogeneous corpora requires prior harmonization of definitions."
      },
      "limits": {
        "fr": "Données fictives ; aucun indicateur d'institution réelle.",
        "en": "Fictional data; no real institutional indicator."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-060-1",
      "document": "LF-NOT-060",
      "route": "notes/provenance-relations-documentaires",
      "anchor": "part-1",
      "title": {
        "fr": "Relations explicites",
        "en": "Explicit relationships"
      },
      "topic": {
        "fr": "Provenance et relations documentaires versionnées",
        "en": "Provenance and versioned documentary relationships"
      },
      "text": {
        "fr": "DataCite prévoit des identifiants liés et des types de relation pour connecter des productions de recherche. Une relation documentaire typée est distincte d'une inférence de causalité historique.",
        "en": "DataCite provides related identifiers and relation types to connect research outputs. A typed documentary relationship differs from an inference of historical causality."
      },
      "limits": {
        "fr": "Schéma local simplifié ; aucune conformité DataCite ni attribution historique revendiquée.",
        "en": "Simplified local schema; no DataCite compliance or historical attribution claimed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "DataCite — Connecting to Works",
          "url": "https://support.datacite.org/docs/connecting-to-works"
        }
      ]
    },
    {
      "id": "lf-not-060-2",
      "document": "LF-NOT-060",
      "route": "notes/provenance-relations-documentaires",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-020",
        "en": "Case LF-LAB-020"
      },
      "topic": {
        "fr": "Provenance et relations documentaires versionnées",
        "en": "Provenance and versioned documentary relationships"
      },
      "text": {
        "fr": "Trois références fictives comportent les couples (A,1), (A,2), (A,1). Le banc compte deux couples distincts et une répétition, sans fusionner les versions 1 et 2.",
        "en": "Three fictional references contain pairs (A,1), (A,2), (A,1). The bench counts two distinct pairs and one repeat without merging versions 1 and 2."
      },
      "limits": {
        "fr": "Schéma local simplifié ; aucune conformité DataCite ni attribution historique revendiquée.",
        "en": "Simplified local schema; no DataCite compliance or historical attribution claimed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-060-3",
      "document": "LF-NOT-060",
      "route": "notes/provenance-relations-documentaires",
      "anchor": "part-3",
      "title": {
        "fr": "Historique",
        "en": "History"
      },
      "topic": {
        "fr": "Provenance et relations documentaires versionnées",
        "en": "Provenance and versioned documentary relationships"
      },
      "text": {
        "fr": "Préserver les métadonnées antérieures et le motif des modifications. Une notice corrigée ne doit pas faire disparaître silencieusement les informations permettant de retrouver la version précédemment citée.",
        "en": "Preserve earlier metadata and the reasons for changes. A corrected record should not silently remove information needed to retrieve the previously cited version."
      },
      "limits": {
        "fr": "Schéma local simplifié ; aucune conformité DataCite ni attribution historique revendiquée.",
        "en": "Simplified local schema; no DataCite compliance or historical attribution claimed."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "DataCite — Track metadata provenance",
          "url": "https://support.datacite.org/docs/tracking-provenance"
        }
      ]
    },
    {
      "id": "lf-not-061-1",
      "document": "LF-NOT-061",
      "route": "notes/robustesse-statistique-mediane",
      "anchor": "part-1",
      "title": {
        "fr": "Sensibilité",
        "en": "Sensitivity"
      },
      "topic": {
        "fr": "Robustesse statistique et valeurs atypiques",
        "en": "Statistical robustness and outliers"
      },
      "text": {
        "fr": "Une moyenne arithmétique dépend de toutes les valeurs ; la médiane dépend de leur ordre. Une valeur atypique peut modifier fortement la moyenne sans déplacer la médiane. Le choix d'un estimateur dépend de la question posée.",
        "en": "An arithmetic mean depends on all values; the median depends on their ordering. An outlier may change the mean substantially without moving the median. Estimator choice depends on the research question."
      },
      "limits": {
        "fr": "Exemple arithmétique fictif ; aucune classification d'événement UAP.",
        "en": "Fictional arithmetic example; no UAP event classification."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-061-2",
      "document": "LF-NOT-061",
      "route": "notes/robustesse-statistique-mediane",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-021",
        "en": "Case LF-LAB-021"
      },
      "topic": {
        "fr": "Robustesse statistique et valeurs atypiques",
        "en": "Statistical robustness and outliers"
      },
      "text": {
        "fr": "Pour [1,2,3,4,5], moyenne et médiane valent 3. Remplacer 5 par 50 porte la moyenne à 12 tout en laissant la médiane à 3. Le banc compare les quatre résultats aux références.",
        "en": "For [1,2,3,4,5], mean and median are both 3. Replacing 5 with 50 raises the mean to 12 while leaving the median at 3. The bench compares all four results with references."
      },
      "limits": {
        "fr": "Exemple arithmétique fictif ; aucune classification d'événement UAP.",
        "en": "Fictional arithmetic example; no UAP event classification."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-061-3",
      "document": "LF-NOT-061",
      "route": "notes/robustesse-statistique-mediane",
      "anchor": "part-3",
      "title": {
        "fr": "Interprétation",
        "en": "Interpretation"
      },
      "topic": {
        "fr": "Robustesse statistique et valeurs atypiques",
        "en": "Statistical robustness and outliers"
      },
      "text": {
        "fr": "Une observation atypique n'est pas nécessairement erronée. Documenter les conditions de mesure, les critères d'exclusion et l'effet des exclusions sur les résultats. Les hypothèses du modèle de mesure restent essentielles.",
        "en": "An atypical observation is not necessarily erroneous. Document measurement conditions, exclusion criteria and effects on results. Measurement-model assumptions remain essential."
      },
      "limits": {
        "fr": "Exemple arithmétique fictif ; aucune classification d'événement UAP.",
        "en": "Fictional arithmetic example; no UAP event classification."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "JCGM 100:2008 — GUM",
          "url": "https://doi.org/10.59161/JCGM100-2008E"
        }
      ]
    },
    {
      "id": "lf-not-062-1",
      "document": "LF-NOT-062",
      "route": "notes/biais-donnees-manquantes",
      "anchor": "part-1",
      "title": {
        "fr": "Absence et valeur",
        "en": "Absence and value"
      },
      "topic": {
        "fr": "Biais de données manquantes et limites de mesure",
        "en": "Missing-data bias and measurement limitations"
      },
      "text": {
        "fr": "Une absence de mesure ne doit pas être assimilée à zéro. Un indicateur de disponibilité et un indicateur de valeur répondent à des questions distinctes. Les limites instrumentales et les conditions d'acquisition doivent accompagner le résultat.",
        "en": "A missing measurement must not be equated with zero. Availability and value indicators address distinct questions. Instrument limitations and acquisition conditions must accompany results."
      },
      "limits": {
        "fr": "Série fictive ; aucune estimation instrumentale réelle.",
        "en": "Fictional series; no real instrumental estimate."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "JCGM 100:2008 — GUM",
          "url": "https://doi.org/10.59161/JCGM100-2008E"
        }
      ]
    },
    {
      "id": "lf-not-062-2",
      "document": "LF-NOT-062",
      "route": "notes/biais-donnees-manquantes",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-022",
        "en": "Case LF-LAB-022"
      },
      "topic": {
        "fr": "Biais de données manquantes et limites de mesure",
        "en": "Missing-data bias and measurement limitations"
      },
      "text": {
        "fr": "Une série fictive [0,2,null,4] contient trois valeurs numériques dont un zéro. La moyenne des valeurs présentes vaut 2, la fraction de données manquantes 1/4. Le banc conserve explicitement le zéro et exclut uniquement l'absence du calcul de moyenne.",
        "en": "A fictional series [0,2,null,4] contains three numeric values including one zero. The available-value mean is 2 and missing fraction is 1/4. The bench explicitly retains zero and excludes only missingness from the mean."
      },
      "limits": {
        "fr": "Série fictive ; aucune estimation instrumentale réelle.",
        "en": "Fictional series; no real instrumental estimate."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-062-3",
      "document": "LF-NOT-062",
      "route": "notes/biais-donnees-manquantes",
      "anchor": "part-3",
      "title": {
        "fr": "Conclusion limitée",
        "en": "Limited conclusion"
      },
      "topic": {
        "fr": "Biais de données manquantes et limites de mesure",
        "en": "Missing-data bias and measurement limitations"
      },
      "text": {
        "fr": "La moyenne des valeurs présentes n'est pas nécessairement une estimation non biaisée de la moyenne de la population. Les mécanismes de données manquantes et l'incertitude doivent être examinés indépendamment.",
        "en": "The available-value mean is not necessarily an unbiased estimate of the population mean. Missing-data mechanisms and uncertainty require independent examination."
      },
      "limits": {
        "fr": "Série fictive ; aucune estimation instrumentale réelle.",
        "en": "Fictional series; no real instrumental estimate."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "JCGM 100:2008 — GUM",
          "url": "https://doi.org/10.59161/JCGM100-2008E"
        }
      ]
    },
    {
      "id": "lf-not-063-1",
      "document": "LF-NOT-063",
      "route": "notes/conservation-integrite-numerique",
      "anchor": "part-1",
      "title": {
        "fr": "Original et dérivé",
        "en": "Original and derivative"
      },
      "topic": {
        "fr": "Conservation numérique et contrôle d'intégrité",
        "en": "Digital preservation and integrity checking"
      },
      "text": {
        "fr": "La Library of Congress décrit la conservation au niveau des bits et la comparaison de métadonnées d'intégrité. Une copie de diffusion peut avoir un format différent de l'original ; ses caractéristiques et son lien au fichier source doivent être documentés.",
        "en": "The Library of Congress describes bit-level preservation and comparison of fixity metadata. An access copy may differ in format from the original; its characteristics and relationship to the source file should be documented."
      },
      "limits": {
        "fr": "Contrôle en mémoire ; aucune migration ou conservation de collection physique.",
        "en": "In-memory check; no migration or physical collection preservation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Library of Congress — Data Integrity Management",
          "url": "https://www.loc.gov/programs/digital-collections-management/inventory-and-custody/data-integrity-management/"
        }
      ]
    },
    {
      "id": "lf-not-063-2",
      "document": "LF-NOT-063",
      "route": "notes/conservation-integrite-numerique",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-023",
        "en": "Case LF-LAB-023"
      },
      "topic": {
        "fr": "Conservation numérique et contrôle d'intégrité",
        "en": "Digital preservation and integrity checking"
      },
      "text": {
        "fr": "Le banc effectue un aller-retour en mémoire d'un petit texte Unicode fictif, encodé en UTF-8. Il contrôle l'égalité des octets après lecture et la correspondance avec le texte initial.",
        "en": "The bench performs an in-memory round trip of a small fictional Unicode text encoded as UTF-8. It checks byte equality after reading and correspondence with the initial text."
      },
      "limits": {
        "fr": "Contrôle en mémoire ; aucune migration ou conservation de collection physique.",
        "en": "In-memory check; no migration or physical collection preservation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-063-3",
      "document": "LF-NOT-063",
      "route": "notes/conservation-integrite-numerique",
      "anchor": "part-3",
      "title": {
        "fr": "Conservation durable",
        "en": "Long-term preservation"
      },
      "topic": {
        "fr": "Conservation numérique et contrôle d'intégrité",
        "en": "Digital preservation and integrity checking"
      },
      "text": {
        "fr": "La fixité ne suffit pas à garantir la lisibilité future. Une politique de conservation doit aussi prendre en compte les formats, les métadonnées et les copies. Les opérations de migration doivent être distinguées des vérifications d'intégrité.",
        "en": "Fixity alone does not ensure future readability. Preservation policy must also address formats, metadata and copies. Migration operations should be distinguished from integrity checks."
      },
      "limits": {
        "fr": "Contrôle en mémoire ; aucune migration ou conservation de collection physique.",
        "en": "In-memory check; no migration or physical collection preservation."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Library of Congress — Data Integrity Management",
          "url": "https://www.loc.gov/programs/digital-collections-management/inventory-and-custody/data-integrity-management/"
        }
      ]
    },
    {
      "id": "lf-not-064-1",
      "document": "LF-NOT-064",
      "route": "notes/archivage-scientifique-versions",
      "anchor": "part-1",
      "title": {
        "fr": "Historique des notices",
        "en": "Record history"
      },
      "topic": {
        "fr": "Archivage scientifique et documentation matérielle versionnée",
        "en": "Scientific archiving and versioned material documentation"
      },
      "text": {
        "fr": "Une description patrimoniale peut évoluer avec les observations et corrections. Conserver l'identifiant de l'objet documentaire et les versions de sa notice permet de citer un état précis, sans assimiler la modification d'un fichier à celle d'un objet physique.",
        "en": "A heritage description may evolve with observations and corrections. Retaining the documentary object's identifier and record versions allows a precise state to be cited without equating a file change with a physical object change."
      },
      "limits": {
        "fr": "Archive synthétique locale ; aucune authentification d'objet ni archivage certifié.",
        "en": "Local synthetic archive; no object authentication or certified archiving."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Library of Congress — Data Integrity Management",
          "url": "https://www.loc.gov/programs/digital-collections-management/inventory-and-custody/data-integrity-management/"
        },
        {
          "title": "DataCite — Connecting to Works",
          "url": "https://support.datacite.org/docs/connecting-to-works"
        }
      ]
    },
    {
      "id": "lf-not-064-2",
      "document": "LF-NOT-064",
      "route": "notes/archivage-scientifique-versions",
      "anchor": "part-2",
      "title": {
        "fr": "Cas LF-LAB-024",
        "en": "Case LF-LAB-024"
      },
      "topic": {
        "fr": "Archivage scientifique et documentation matérielle versionnée",
        "en": "Scientific archiving and versioned material documentation"
      },
      "text": {
        "fr": "Une archive fictive contient une notice v1 et une notice v2 du même identifiant P. Après sérialisation JSON et lecture, le banc vérifie que les deux versions sont conservées et que v1 reste récupérable avec sa valeur initiale.",
        "en": "A fictional archive contains records v1 and v2 of identifier P. After JSON serialization and reading, the bench checks that both versions are retained and v1 remains retrievable with its initial value."
      },
      "limits": {
        "fr": "Archive synthétique locale ; aucune authentification d'objet ni archivage certifié.",
        "en": "Local synthetic archive; no object authentication or certified archiving."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": []
    },
    {
      "id": "lf-not-064-3",
      "document": "LF-NOT-064",
      "route": "notes/archivage-scientifique-versions",
      "anchor": "part-3",
      "title": {
        "fr": "Intégration",
        "en": "Integration"
      },
      "topic": {
        "fr": "Archivage scientifique et documentation matérielle versionnée",
        "en": "Scientific archiving and versioned material documentation"
      },
      "text": {
        "fr": "Les notices, leurs références et les résultats de calcul doivent rester distincts mais reliés. Un registre versionné permet de vérifier les relations internes ; la validité historique et scientifique exige toujours l'examen des sources et, selon le cas, des mesures indépendantes.",
        "en": "Records, references and computational results should remain distinct but linked. A versioned registry enables internal relationship checks; historical and scientific validity still requires source examination and, where appropriate, independent measurements."
      },
      "limits": {
        "fr": "Archive synthétique locale ; aucune authentification d'objet ni archivage certifié.",
        "en": "Local synthetic archive; no object authentication or certified archiving."
      },
      "status": "editorial-synthesis",
      "version": "1.0",
      "date": "2026-12-04",
      "references": [
        {
          "title": "Library of Congress — Data Integrity Management",
          "url": "https://www.loc.gov/programs/digital-collections-management/inventory-and-custody/data-integrity-management/"
        },
        {
          "title": "DataCite — Connecting to Works",
          "url": "https://support.datacite.org/docs/connecting-to-works"
        }
      ]
    }
  ]
};
