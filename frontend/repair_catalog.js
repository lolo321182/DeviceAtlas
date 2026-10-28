/* Généré à partir de catalogue/build_catalog.py. */
window.DEVICEATLAS_REPAIR_CATALOG = {
  "version": "1.0",
  "devices": [
    {
      "id": "iphone",
      "label": "iPhone"
    },
    {
      "id": "android",
      "label": "Téléphone Android"
    },
    {
      "id": "ipad",
      "label": "iPad"
    },
    {
      "id": "android_tablet",
      "label": "Tablette Android"
    },
    {
      "id": "windows_laptop",
      "label": "Portable Windows"
    },
    {
      "id": "windows_desktop",
      "label": "PC fixe Windows"
    },
    {
      "id": "mac_laptop",
      "label": "MacBook"
    },
    {
      "id": "mac_desktop",
      "label": "Mac fixe"
    },
    {
      "id": "linux_laptop",
      "label": "Portable Linux"
    },
    {
      "id": "linux_desktop",
      "label": "PC fixe Linux"
    }
  ],
  "sources": {
    "screen": [
      {
        "label": "Apple — remplacement d'écran iPhone",
        "url": "https://support.apple.com/fr-ca/iphone/repair/screen-replacement"
      },
      {
        "label": "Google — écran Pixel fissuré",
        "url": "https://support.google.com/pixelphone/answer/16250690?hl=fr"
      }
    ],
    "liquid": [
      {
        "label": "Apple — détection de liquide sur iPhone",
        "url": "https://support.apple.com/fr-ca/102643"
      }
    ],
    "swollen": [
      {
        "label": "Microsoft — entretien et gonflement de batterie",
        "url": "https://support.microsoft.com/en-us/windows/experience/power-battery/caring-for-your-battery-in-windows"
      }
    ],
    "defender": [
      {
        "label": "Microsoft — traitement des menaces Defender",
        "url": "https://learn.microsoft.com/en-us/powershell/module/defender/remove-mpthreat"
      }
    ]
  },
  "cases": [
    {
      "id": "screen_shattered",
      "title": "Écran en plusieurs morceaux",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Un écran éclaté en plusieurs morceaux ne se répare pas avec de la colle : le module d'affichage doit généralement être remplacé. L'appareil entier n'est pas forcément hors service.",
      "checks": [
        "Vérifiez visuellement si seuls la vitre ou également le châssis et l'arrière sont endommagés.",
        "Si c'est sans danger, observez s'il y a encore une image, un son ou une vibration."
      ],
      "actions": [
        "Éteignez l'appareil si possible et évitez de toucher les éclats.",
        "Demandez le remplacement du module d'écran adapté au modèle; n'essayez pas de recoller la dalle."
      ],
      "escalation": "Si le boîtier est plié, si la batterie est exposée, gonflée ou chaude, cessez toute utilisation et confiez l'appareil à un professionnel.",
      "keywords": "écran quatre morceaux vitre cassée brisé 4 morceaux quatre morceaux écran éclaté",
      "branches": [
        {
          "question": "L'appareil réagit-il encore ?",
          "answers": [
            {
              "label": "Il sonne, vibre ou démarre",
              "detail": "L'appareil peut encore fonctionner, mais l'écran doit être remplacé; d'autres dommages restent possibles."
            },
            {
              "label": "Aucune réaction",
              "detail": "L'écran est détruit et une autre panne est possible. Une inspection est nécessaire avant de conclure que l'appareil entier est irréparable."
            },
            {
              "label": "Je ne sais pas",
              "detail": "Ne branchez pas un appareil déformé ou anormalement chaud; faites vérifier l'écran et l'alimentation."
            }
          ]
        }
      ],
      "source": "screen"
    },
    {
      "id": "screen_crack",
      "title": "Vitre fissurée mais image normale",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "important",
      "assessment": "Une fissure visible est un dommage physique. Selon le modèle, la vitre et la dalle peuvent former un seul module; on ne peut pas choisir la pièce exacte sans inspection.",
      "checks": [
        "Vérifiez si l'image et le tactile fonctionnent sur toute la surface.",
        "Observez si la fissure s'étend ou si des éclats se détachent."
      ],
      "actions": [
        "Faites remplacer la vitre ou le module compatible après devis.",
        "Sauvegardez les données si l'appareil fonctionne normalement et sans risque."
      ],
      "escalation": "Consultez rapidement si l'affichage change, si la vitre se détache ou si l'appareil chauffe.",
      "keywords": "écran cassé fissure tactile",
      "branches": [],
      "source": "screen"
    },
    {
      "id": "screen_black_spots",
      "title": "Taches noires après un choc",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Des taches noires apparues après un choc sont compatibles avec une dalle physiquement endommagée; un réglage logiciel ne répare pas la dalle.",
      "checks": [
        "Comparez l'écran avant et après redémarrage si l'appareil est sûr à utiliser.",
        "Sur ordinateur, comparez avec un écran externe compatible."
      ],
      "actions": [
        "Sauvegardez les données si possible sans aggraver le dommage.",
        "Faites examiner et remplacer la dalle ou le module d'écran si le dommage est confirmé."
      ],
      "escalation": "Si l'écran externe est aussi atteint, une autre panne graphique peut coexister.",
      "keywords": "tache noire encre écran",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_lines_drop",
      "title": "Lignes après une chute",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Les lignes après un impact peuvent venir de la dalle ou d'une connexion interne; le symptôme seul ne distingue pas ces causes.",
      "checks": [
        "Notez si les lignes sont présentes dès l'allumage.",
        "Sur ordinateur, comparez avec un écran externe si possible."
      ],
      "actions": [
        "Évitez de presser ou plier l'écran.",
        "Faites inspecter le module d'affichage et ses connexions avant d'acheter une pièce."
      ],
      "escalation": "Faites examiner l'appareil si les lignes persistent ou si le châssis est déformé.",
      "keywords": "lignes chute bande écran",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_lines_screenshot",
      "title": "Lignes visibles dans une capture d'écran",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Si les lignes apparaissent aussi dans la capture consultée sur un autre appareil, une cause logicielle ou graphique est possible; ce test ne confirme pas à lui seul le composant en cause.",
      "checks": [
        "Effectuez une capture d'écran normale et ouvrez-la sur un autre appareil.",
        "Notez si le problème concerne toutes les applications."
      ],
      "actions": [
        "Redémarrez puis vérifiez les mises à jour officielles du système et du pilote graphique si applicable.",
        "Si seule une application est touchée, mettez-la à jour ou réinstallez-la après avoir protégé ses données."
      ],
      "escalation": "Si le défaut demeure dans le firmware ou sur plusieurs écrans, faites contrôler le circuit graphique.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_blank_sounds",
      "title": "Écran noir mais sons ou vibrations",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "L'appareil peut fonctionner alors que l'écran, son éclairage ou une connexion est défaillant; la cause reste à confirmer.",
      "checks": [
        "Vérifiez la luminosité et la présence de sons ou vibrations.",
        "Pour un ordinateur, essayez un écran externe et un câble connus fonctionnels."
      ],
      "actions": [
        "Redémarrez par la procédure normale du fabricant si cela est possible.",
        "Si l'écran externe fonctionne, faites examiner l'écran interne et sa connexion."
      ],
      "escalation": "Si aucun écran ne fonctionne ou après un choc, demandez un diagnostic matériel.",
      "keywords": "",
      "branches": [
        {
          "question": "Un écran externe fonctionne-t-il ?",
          "answers": [
            {
              "label": "Oui",
              "detail": "Pour un ordinateur, cela oriente vers l'écran interne ou sa connexion, sans confirmer la pièce fautive."
            },
            {
              "label": "Non",
              "detail": "Le problème peut dépasser l'écran interne. Il faut examiner le démarrage et la sortie graphique."
            },
            {
              "label": "Impossible à essayer",
              "detail": "Le test n'est pas disponible ou pas adapté à cet appareil; faites vérifier l'écran et le démarrage."
            }
          ]
        }
      ],
      "source": null
    },
    {
      "id": "screen_only_external",
      "title": "Portable noir, écran externe fonctionnel",
      "category": "Écran et affichage",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Un écran externe fonctionnel oriente vers l'affichage interne ou son circuit, sans confirmer si la dalle, le câble ou le rétroéclairage est fautif.",
      "checks": [
        "Vérifiez le réglage de sortie et la luminosité de l'écran interne.",
        "Observez si l'image interne change selon l'ouverture du couvercle, sans forcer les charnières."
      ],
      "actions": [
        "Sauvegardez les données sur l'écran externe si l'appareil est stable.",
        "Faites vérifier la dalle et son câble avant de remplacer un composant."
      ],
      "escalation": "Une charnière endommagée ou une image instable nécessite une inspection.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_external_black",
      "title": "Moniteur externe sans signal",
      "category": "Écran et affichage",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un message « aucun signal » indique que le moniteur ne reçoit pas de signal exploitable; il ne prouve pas que l'ordinateur est mort.",
      "checks": [
        "Vérifiez la bonne entrée HDMI ou DisplayPort sur le moniteur.",
        "Essayez un câble et, si disponibles, un autre port ou un autre écran compatibles."
      ],
      "actions": [
        "Reconnectez les câbles avec les appareils arrêtés si le fabricant le recommande.",
        "Sélectionnez l'affichage externe dans les réglages une fois l'ordinateur démarré."
      ],
      "escalation": "Si aucun écran ne reçoit de signal, faites diagnostiquer le démarrage et la sortie graphique.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_flicker_brightness",
      "title": "Image qui scintille à faible luminosité",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le scintillement peut dépendre de la luminosité, du taux de rafraîchissement, du pilote ou du matériel.",
      "checks": [
        "Comparez plusieurs niveaux de luminosité.",
        "Sur ordinateur, testez le moniteur externe et un autre taux de rafraîchissement proposé."
      ],
      "actions": [
        "Essayez les réglages d'affichage officiels et installez les mises à jour proposées.",
        "Si le phénomène a commencé après un choc, faites examiner l'écran."
      ],
      "escalation": "Consultez si le scintillement provoque une gêne ou persiste avant le chargement du système.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_ghost_touch",
      "title": "Tactile qui agit seul",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Un tactile qui déclenche des actions seul peut venir de l'humidité, d'un protecteur, d'un accessoire ou d'une dalle défectueuse.",
      "checks": [
        "Retirez le chargeur et observez si le symptôme cesse.",
        "Vérifiez si l'écran est sec et si le protecteur est endommagé."
      ],
      "actions": [
        "Nettoyez et séchez la surface selon les recommandations du fabricant.",
        "Si le défaut persiste sans accessoire, faites contrôler le tactile."
      ],
      "escalation": "Après liquide ou écran soulevé, ne chargez pas et faites inspecter l'appareil.",
      "keywords": "ghost touch tactile fantôme",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_touch_zone",
      "title": "Une zone tactile ne répond plus",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Une zone inactive peut provenir du protecteur, du logiciel ou du digitiseur; les fissures et chocs renforcent l'hypothèse matérielle.",
      "checks": [
        "Essayez la même zone dans plusieurs applications.",
        "Retirez provisoirement un protecteur amovible si vous pouvez le faire sans danger."
      ],
      "actions": [
        "Redémarrez et mettez à jour le système si la navigation le permet.",
        "Si la même zone reste inactive, demandez un diagnostic et un devis d'écran."
      ],
      "escalation": "Faites sauvegarder les données avant une réparation si le tactile empêche l'accès.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_brightness",
      "title": "Écran très sombre",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une image très sombre peut être liée aux réglages, au capteur de luminosité ou au rétroéclairage selon l'appareil.",
      "checks": [
        "Désactivez temporairement la luminosité automatique et augmentez la luminosité.",
        "Vérifiez si l'image reste sombre au démarrage."
      ],
      "actions": [
        "Vérifiez le mode économie d'énergie et les réglages d'affichage.",
        "Si le défaut reste présent sur un portable, faites contrôler la dalle et le rétroéclairage."
      ],
      "escalation": "Un écran noir après un dommage nécessite un examen plutôt qu'un achat de pièce au hasard.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_dead_pixels",
      "title": "Points fixes ou pixels défectueux",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Des points toujours identiques peuvent correspondre à des pixels ou sous-pixels défectueux; les applications ne réparent pas tous les défauts physiques.",
      "checks": [
        "Affichez des images unies de différentes couleurs.",
        "Vérifiez si les points restent au même endroit en changeant d'application."
      ],
      "actions": [
        "Consultez la politique de garantie et de pixels du fabricant.",
        "Si le défaut est confirmé et gênant, demandez un remplacement de l'écran."
      ],
      "escalation": "N'exercez pas de pression sur la dalle pour essayer de débloquer un pixel.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_burnin",
      "title": "Image fantôme persistante",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une image fantôme peut être temporaire ou résulter d'une usure persistante de la dalle; elle ne prouve pas à elle seule une panne complète.",
      "checks": [
        "Affichez une image uniforme et observez si la trace demeure après un temps de repos.",
        "Vérifiez si la trace apparaît indépendamment de l'application."
      ],
      "actions": [
        "Réduisez l'affichage prolongé d'éléments fixes et utilisez les options d'entretien prévues par le fabricant.",
        "Si la marque est permanente, demandez un devis de remplacement de la dalle."
      ],
      "escalation": "Évitez les logiciels promettant une réparation garantie d'une dalle brûlée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_backlight",
      "title": "Image visible uniquement sous une lampe",
      "category": "Écran et affichage",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Une image très faible visible à la lumière peut indiquer un rétroéclairage ou son alimentation; d'autres causes sont possibles.",
      "checks": [
        "Réglez la luminosité et essayez un écran externe.",
        "Vérifiez si le défaut apparaît avant le démarrage du système."
      ],
      "actions": [
        "Sauvegardez les données si l'écran externe permet l'accès.",
        "Demandez un contrôle de la dalle et du circuit de rétroéclairage."
      ],
      "escalation": "Ne démontez pas un moniteur ou son alimentation : des tensions dangereuses peuvent subsister.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_fold",
      "title": "Écran pliable marqué ou décollé",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "important",
      "assessment": "Une marque, un décollement ou un bruit anormal près du pli peut toucher la dalle ou sa protection spécifique; la réparation dépend du modèle.",
      "checks": [
        "Vérifiez si le fabricant permet de retirer ou remplacer le film installé.",
        "Observez si la zone tactile ou l'affichage sont atteints sans forcer le pli."
      ],
      "actions": [
        "Arrêtez de plier l'appareil si la surface se soulève ou craque.",
        "Consultez le service du fabricant pour le film ou le module d'écran."
      ],
      "escalation": "N'arrachez pas la couche protectrice si le fabricant déconseille son retrait.",
      "keywords": "pliable fold charnière film",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_ipad_bent",
      "title": "Tablette pliée et écran soulevé",
      "category": "Écran et affichage",
      "devices": [
        "ipad",
        "android_tablet"
      ],
      "severity": "stop",
      "assessment": "Un écran qui se soulève avec un châssis plié peut masquer une batterie endommagée; ne le remettez pas en place par pression.",
      "checks": [
        "Regardez si la coque est déformée ou si un jour s'ouvre autour de l'écran.",
        "Vérifiez à distance si l'appareil chauffe anormalement."
      ],
      "actions": [
        "Cessez d'utiliser et de charger l'appareil.",
        "Faites évaluer le châssis, la batterie et l'écran ensemble."
      ],
      "escalation": "Si la batterie semble gonflée ou si une odeur apparaît, ne manipulez pas l'intérieur et contactez un professionnel.",
      "keywords": "tablette pliée écran décollé",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_color",
      "title": "Couleurs incorrectes sur un seul écran",
      "category": "Écran et affichage",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un profil de couleur, un câble ou une dalle peuvent modifier l'image; un seul symptôme ne suffit pas à identifier le responsable.",
      "checks": [
        "Comparez les couleurs avec un autre câble ou écran si possible.",
        "Vérifiez le mode nuit, le HDR et le profil colorimétrique."
      ],
      "actions": [
        "Rétablissez les réglages d'affichage connus fonctionnels.",
        "Si un seul moniteur reste incorrect avec plusieurs sources, faites le contrôler."
      ],
      "escalation": "Évitez d'ouvrir un écran externe ou son alimentation.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_rotation",
      "title": "Rotation d'écran bloquée",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "La rotation peut être verrouillée, non prise en charge par l'application ou liée à un capteur; ce n'est pas forcément un écran défectueux.",
      "checks": [
        "Vérifiez le verrouillage de rotation dans les commandes du système.",
        "Essayez une application qui prend normalement en charge les deux orientations."
      ],
      "actions": [
        "Désactivez le verrouillage et redémarrez l'appareil.",
        "Si toutes les applications restent bloquées, cherchez un diagnostic du capteur propre au fabricant."
      ],
      "escalation": "Après une chute ou du liquide, faites contrôler les capteurs.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_touch_after_repair",
      "title": "Tactile défectueux après changement d'écran",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Une pièce incompatible, une connexion ou une calibration incomplète peuvent expliquer le défaut après remplacement.",
      "checks": [
        "Vérifiez si le problème a commencé immédiatement après la réparation.",
        "Consultez l'historique des pièces ou l'outil de calibration proposé par le fabricant si disponible."
      ],
      "actions": [
        "Retournez chez le réparateur pour contrôler la pièce et terminer une éventuelle calibration.",
        "Sauvegardez l'appareil si l'accès est encore possible."
      ],
      "escalation": "Une nouvelle pièce n'est pas automatiquement compatible avec chaque variante du modèle.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_swollen",
      "title": "Batterie gonflée ou coque qui s'ouvre",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "stop",
      "assessment": "Un gonflement peut signaler une batterie endommagée. Il ne faut ni appuyer dessus, ni la percer, ni tenter de la recoller.",
      "checks": [
        "Observez sans presser si l'écran, le clavier ou le dos se soulève.",
        "Vérifiez à distance s'il y a une odeur, une chaleur ou de la fumée."
      ],
      "actions": [
        "Arrêtez l'appareil et cessez de le charger si cela peut être fait sans danger.",
        "Éloignez-vous en cas de fumée et contactez les services d'urgence; sinon contactez un professionnel pour le remplacement."
      ],
      "escalation": "Ne tentez pas d'ouvrir ou d'écraser une batterie gonflée.",
      "keywords": "batterie gonfle gonflée ecran souleve",
      "branches": [
        {
          "question": "Y a-t-il de la fumée ou une chaleur dangereuse ?",
          "answers": [
            {
              "label": "Oui",
              "detail": "Éloignez-vous et contactez les services d'urgence. Ne tentez pas de déplacer ou de démonter une batterie en train de fumer."
            },
            {
              "label": "Non",
              "detail": "Arrêtez l'utilisation et la charge si cela est sans danger; contactez un professionnel pour examiner et remplacer la batterie."
            },
            {
              "label": "Je ne sais pas",
              "detail": "Ne pressez pas le boîtier et ne chargez pas l'appareil; demandez une inspection."
            }
          ]
        }
      ],
      "source": "swollen"
    },
    {
      "id": "battery_fast_drain",
      "title": "Batterie qui se vide rapidement",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une autonomie faible peut venir de l'usure, d'une application, d'un signal faible ou des conditions d'utilisation.",
      "checks": [
        "Comparez l'utilisation par application dans les réglages du système.",
        "Consultez la capacité et les cycles si l'appareil les expose."
      ],
      "actions": [
        "Mettez à jour les applications et limitez celles qui consomment anormalement.",
        "Si la capacité est faible ou l'autonomie reste insuffisante, demandez un diagnostic de batterie."
      ],
      "escalation": "Une batterie chaude, gonflée ou déformée doit être prise en charge sans continuer les essais.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_capacity_low",
      "title": "Capacité maximale sous 80 %",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une capacité inférieure à 80 % indique une autonomie potentiellement réduite; ce seuil ne signifie pas que l'appareil va tomber en panne à une date précise.",
      "checks": [
        "Vérifiez que la capacité affichée provient de l'appareil et comparez-la à son autonomie réelle.",
        "Consultez les critères de service du fabricant."
      ],
      "actions": [
        "Envisagez le remplacement de la batterie si l'autonomie ne répond plus à vos besoins.",
        "Demandez une pièce et un devis adaptés au modèle."
      ],
      "escalation": "Un pourcentage incohérent ou absent exige d'autres mesures, pas une date inventée.",
      "keywords": "santé batterie usure 80",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_shutdown_30",
      "title": "Extinction soudaine alors qu'il reste de la charge",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une extinction avant 0 % peut venir d'une batterie dégradée, d'une estimation incorrecte ou d'un autre défaut d'alimentation.",
      "checks": [
        "Notez le pourcentage et la température au moment de l'extinction.",
        "Vérifiez si le symptôme apparaît avec une alimentation compatible."
      ],
      "actions": [
        "Sauvegardez les données si l'appareil redémarre normalement.",
        "Demandez un contrôle de la batterie et du circuit d'alimentation si le problème se répète."
      ],
      "escalation": "Arrêtez les essais si la batterie gonfle ou si le boîtier devient anormalement chaud.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_percentage_jump",
      "title": "Pourcentage de batterie qui saute",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Des variations soudaines peuvent provenir d'une mesure recalculée, de l'usure ou d'un défaut; elles ne permettent pas de déterminer seules la santé réelle.",
      "checks": [
        "Notez les pourcentages avant et après un redémarrage.",
        "Vérifiez si le phénomène se répète avec différents niveaux de charge."
      ],
      "actions": [
        "Installez les mises à jour officielles et utilisez l'appareil normalement pour observer la tendance.",
        "Si les sauts ou extinctions persistent, faites tester la batterie."
      ],
      "escalation": "N'utilisez pas de procédure de décharge extrême ou de recalibrage non recommandée par le fabricant.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_not_detected",
      "title": "Batterie non détectée par le diagnostic",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "L'absence de lecture peut venir d'un pilote, d'une autorisation ou d'une batterie réellement absente; elle ne prouve pas une panne.",
      "checks": [
        "Vérifiez si le système affiche une icône ou des informations de batterie.",
        "Lancez le diagnostic fourni par le fabricant lorsque disponible."
      ],
      "actions": [
        "Redémarrez puis vérifiez les mises à jour système et du micrologiciel proposées officiellement.",
        "Si la batterie n'est jamais reconnue, demandez une vérification du connecteur et de la batterie."
      ],
      "escalation": "Ne forcez pas l'accès aux composants et ne contournez pas les protections.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_zero_cycles",
      "title": "Nombre de cycles absent ou à zéro",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Certains appareils ne fournissent pas de compteur de cycles; un zéro peut signifier que l'information n'est pas prise en charge.",
      "checks": [
        "Comparez avec les informations de batterie du système ou du fabricant.",
        "Vérifiez si la capacité maximale est disponible."
      ],
      "actions": [
        "Suivez l'autonomie et les mesures réellement accessibles au fil du temps.",
        "Demandez un contrôle si l'autonomie est insuffisante."
      ],
      "escalation": "Ne déduisez pas que la batterie est neuve à partir d'un compteur absent.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_limit_80",
      "title": "Charge bloquée à 60 ou 80 %",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une limite de charge configurée peut arrêter la recharge avant 100 %; une batterie ou un chargeur défectueux restent possibles.",
      "checks": [
        "Cherchez une limite de charge ou un mode de préservation dans les réglages du fabricant.",
        "Vérifiez si le même seuil est reproduit à chaque charge."
      ],
      "actions": [
        "Modifiez la limite uniquement si vous souhaitez une charge plus élevée et si le système le permet.",
        "Si aucune limite n'est activée et que la charge ne progresse pas, faites tester l'alimentation."
      ],
      "escalation": "N'interprétez pas ce seuil seul comme une preuve de batterie usée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_cold",
      "title": "Appareil s'éteint au froid",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Le froid peut réduire temporairement les performances d'une batterie; des extinctions persistantes à température normale exigent une vérification.",
      "checks": [
        "Notez si l'appareil redémarre après un retour progressif à température ambiante.",
        "Comparez avec le comportement à l'intérieur."
      ],
      "actions": [
        "Laissez l'appareil revenir naturellement à température ambiante avant de le charger.",
        "Si les extinctions persistent à température normale, faites contrôler la batterie."
      ],
      "escalation": "Ne chauffez pas directement la batterie et ne la placez pas près d'une source de chaleur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_update_drain",
      "title": "Autonomie réduite après une mise à jour",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une mise à jour peut temporairement modifier l'activité en arrière-plan, mais une forte décharge persistante peut avoir une autre cause.",
      "checks": [
        "Vérifiez les applications qui consomment dans les réglages.",
        "Observez si l'autonomie se stabilise après les tâches de mise à jour."
      ],
      "actions": [
        "Installez les correctifs officiels et redémarrez normalement.",
        "Si le problème persiste, vérifiez la capacité de batterie et contactez le support."
      ],
      "escalation": "Sauvegardez avant toute réinitialisation proposée par le fabricant.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_mac_service",
      "title": "Message de service de batterie sur Mac",
      "category": "Batterie et alimentation",
      "devices": [
        "mac_laptop"
      ],
      "severity": "normal",
      "assessment": "Un message de service indique que macOS recommande une vérification; l'état et l'urgence dépendent du message et du comportement réel.",
      "checks": [
        "Consultez l'état de la batterie dans les réglages macOS.",
        "Notez les extinctions et l'autonomie observées."
      ],
      "actions": [
        "Sauvegardez vos données si l'appareil est utilisable sans risque.",
        "Contactez Apple ou un réparateur qualifié pour tester et remplacer la batterie si nécessaire."
      ],
      "escalation": "En cas de gonflement, cessez l'utilisation et la charge.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_iphone_service",
      "title": "Message de batterie importante sur iPhone",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone"
      ],
      "severity": "normal",
      "assessment": "Un message de service ou d'identification de batterie peut correspondre à une usure ou à une pièce non reconnue; son texte exact compte.",
      "checks": [
        "Lisez le message dans les réglages de batterie et, si disponible, l'historique des pièces.",
        "Notez si le message est apparu après une réparation."
      ],
      "actions": [
        "Vérifiez les conseils Apple associés au message exact.",
        "Contactez le réparateur ou Apple si la batterie nécessite un contrôle ou une calibration."
      ],
      "escalation": "Ne concluez pas qu'une batterie est dangereuse uniquement parce qu'une pièce n'est pas reconnue.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_android_hot_idle",
      "title": "Téléphone chaud sans utilisation",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "important",
      "assessment": "Une activité en arrière-plan, un signal faible ou un défaut peuvent provoquer une chaleur inhabituelle.",
      "checks": [
        "Vérifiez si une application consomme beaucoup de batterie.",
        "Retirez la charge et observez si l'appareil refroidit normalement."
      ],
      "actions": [
        "Fermez l'application suspecte et installez les mises à jour officielles.",
        "Si la chaleur persiste au repos, faites contrôler l'appareil."
      ],
      "escalation": "Si la chaleur est excessive, si le boîtier gonfle ou s'il y a une odeur, arrêtez l'appareil et la charge.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_off_drain",
      "title": "Batterie déchargée pendant l'arrêt",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une baisse en veille n'est pas identique à une baisse appareil complètement éteint; l'état réel doit d'abord être confirmé.",
      "checks": [
        "Vérifiez si l'appareil était en veille ou réellement éteint.",
        "Comparez la charge avant et après une période similaire."
      ],
      "actions": [
        "Vérifiez les fonctions de réveil et les applications si l'appareil était en veille.",
        "Si la perte est importante même éteint, demandez un test de batterie et d'alimentation."
      ],
      "escalation": "Une mesure isolée ne suffit pas à confirmer une fuite électrique.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_not_original",
      "title": "Batterie remplacée non reconnue",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Après un remplacement, certains modèles affichent un message de pièce ou nécessitent une configuration; cela dépend du modèle et de la réparation.",
      "checks": [
        "Notez le message exact et la date de réparation.",
        "Consultez l'historique des pièces ou l'outil de réparation officiel s'il est proposé."
      ],
      "actions": [
        "Recontactez le réparateur pour vérifier la compatibilité et la finalisation de la réparation.",
        "Surveillez la charge et l'autonomie sans forcer une manipulation interne."
      ],
      "escalation": "En cas de gonflement ou de chaleur anormale, cessez l'utilisation.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "charge_no_response",
      "title": "Ne charge plus avec un câble",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Le câble, l'adaptateur, la prise, le port ou le circuit de charge peuvent être en cause.",
      "checks": [
        "Essayez une autre prise et un câble compatible en bon état.",
        "Vérifiez si le connecteur est humide, desserré ou visiblement endommagé."
      ],
      "actions": [
        "Utilisez un chargeur compatible connu fonctionnel.",
        "Si plusieurs accessoires fiables échouent, faites contrôler le port et le circuit de charge."
      ],
      "escalation": "Ne branchez pas un connecteur mouillé ou brûlé; n'insérez pas d'objet métallique dans le port.",
      "keywords": "ne recharge plus chargeur usb",
      "branches": [
        {
          "question": "Un autre câble et chargeur compatibles fonctionnent-ils ?",
          "answers": [
            {
              "label": "Oui",
              "detail": "Le premier câble ou adaptateur est suspect. Remplacez uniquement l'accessoire identifié comme défectueux."
            },
            {
              "label": "Non",
              "detail": "Le port ou le circuit de charge peut être en cause; faites confirmer la panne avant de remplacer une pièce."
            },
            {
              "label": "Je n'ai pas essayé",
              "detail": "Un essai avec des accessoires compatibles et secs aide à isoler la cause."
            }
          ]
        }
      ],
      "source": null
    },
    {
      "id": "charge_water_alert",
      "title": "Alerte liquide dans le connecteur",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "important",
      "assessment": "Une alerte de liquide signifie que la connexion peut être humide; forcer la charge peut endommager l'appareil.",
      "checks": [
        "Débranchez le câble et observez l'alerte sans insérer d'objet dans le port.",
        "Vérifiez si le câble ou l'accessoire est également mouillé."
      ],
      "actions": [
        "Laissez sécher à l'air libre selon les consignes du fabricant avant de réessayer.",
        "Si l'alerte persiste avec plusieurs câbles secs, demandez une inspection."
      ],
      "escalation": "N'utilisez ni sèche-cheveux, air comprimé, coton-tige ni riz pour forcer le séchage du port.",
      "keywords": "humidité liquide eau connecteur",
      "branches": [],
      "source": "liquid"
    },
    {
      "id": "charge_loose",
      "title": "Câble ne tient plus dans le port",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Un câble qui bouge peut être usé, mal adapté ou indiquer un port abîmé ou obstrué.",
      "checks": [
        "Essayez un autre câble compatible.",
        "Observez le port à la lumière sans y insérer d'objet."
      ],
      "actions": [
        "Si le port est sale, suivez la méthode de nettoyage externe recommandée par le fabricant.",
        "Si plusieurs câbles tiennent mal, faites inspecter ou remplacer le connecteur."
      ],
      "escalation": "Ne forcez pas le câble et n'utilisez pas d'objet métallique dans le port.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "charge_burnt",
      "title": "Port ou câble noirci, odeur de brûlé",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "stop",
      "assessment": "Des traces de brûlure ou une odeur anormale peuvent indiquer une surchauffe ou un défaut électrique.",
      "checks": [
        "Sans toucher les parties chaudes, observez si l'accessoire ou le port présente des marques.",
        "Ne poursuivez pas les essais pour identifier la cause."
      ],
      "actions": [
        "Débranchez si cela peut être fait sans danger et cessez l'utilisation.",
        "Faites inspecter le chargeur, le connecteur et l'appareil par un professionnel."
      ],
      "escalation": "En présence de fumée ou de flammes, éloignez-vous et contactez les secours.",
      "keywords": "chargeur brûlé odeur fumée",
      "branches": [],
      "source": null
    },
    {
      "id": "charge_slow",
      "title": "Charge beaucoup plus lente qu'avant",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "La puissance du chargeur, le câble, la température ou une limite logicielle peuvent ralentir la charge.",
      "checks": [
        "Comparez avec le chargeur et le câble recommandés pour le modèle.",
        "Vérifiez si l'appareil est très sollicité ou chaud pendant la charge."
      ],
      "actions": [
        "Essayez une prise et un ensemble chargeur-câble compatibles connus fonctionnels.",
        "Si le problème persiste après refroidissement et sur plusieurs accessoires, faites tester le port."
      ],
      "escalation": "Un chargeur brûlant ou déformé ne doit plus être utilisé.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "charge_wireless_only",
      "title": "Recharge sans fil fonctionne mais câble échoue",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "Le port, le câble ou leur connexion sont suspects si la charge sans fil fonctionne; cela ne confirme pas la pièce fautive.",
      "checks": [
        "Essayez un second câble et un adaptateur compatibles.",
        "Vérifiez qu'il n'y a pas d'alerte d'humidité ou de dommage visible."
      ],
      "actions": [
        "Faites inspecter le port si les accessoires fiables échouent.",
        "La charge sans fil peut être utilisée seulement si le fabricant la prend en charge et que l'appareil est sec et intact."
      ],
      "escalation": "N'utilisez pas la charge sans fil sur un appareil mouillé, gonflé ou excessivement chaud.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "charge_wireless_fail",
      "title": "Recharge sans fil ne démarre pas",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "La position, la coque, la compatibilité ou le chargeur peuvent empêcher la recharge sans fil.",
      "checks": [
        "Confirmez que le modèle prend en charge le chargeur utilisé.",
        "Retirez une coque ou un accessoire incompatible et recentrez l'appareil."
      ],
      "actions": [
        "Essayez une alimentation et un chargeur sans fil compatibles connus fonctionnels.",
        "Si seule la recharge sans fil échoue, faites inspecter l'appareil."
      ],
      "escalation": "Arrêtez si le chargeur ou l'appareil chauffe anormalement.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "charge_laptop_underpowered",
      "title": "Portable signale un chargeur insuffisant",
      "category": "Charge et connecteurs",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une puissance ou un protocole USB-C insuffisant peut limiter la charge et les performances.",
      "checks": [
        "Vérifiez la puissance et le protocole requis par le fabricant.",
        "Vérifiez que le câble prend en charge la puissance nécessaire."
      ],
      "actions": [
        "Utilisez le chargeur et le câble compatibles recommandés.",
        "Si l'alerte persiste avec le chargeur adéquat, faites tester le port et l'adaptateur."
      ],
      "escalation": "Ne tentez pas de modifier un adaptateur secteur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "charge_intermittent",
      "title": "La charge commence et s'arrête",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une charge intermittente peut venir du câble, d'un contact, du port, de la température ou du circuit de charge.",
      "checks": [
        "Essayez un câble et une prise connus fonctionnels.",
        "Notez si la charge s'interrompt lorsque le connecteur bouge, sans le forcer."
      ],
      "actions": [
        "Remplacez l'accessoire défectueux s'il est identifié.",
        "Si le port est instable avec plusieurs câbles, faites-le inspecter."
      ],
      "escalation": "Ne laissez pas un branchement qui chauffe ou émet une odeur fonctionner sans surveillance.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "power_no_start",
      "title": "Appareil ne réagit pas au bouton d'alimentation",
      "category": "Démarrage et système",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "L'absence de réaction peut venir de l'alimentation, de la batterie, du bouton ou de la carte; on ne peut pas conclure immédiatement que l'appareil est mort.",
      "checks": [
        "Essayez une prise et une alimentation compatibles connues fonctionnelles.",
        "Cherchez un voyant, un son, une vibration ou une réaction sur un écran externe."
      ],
      "actions": [
        "Appliquez uniquement la procédure de redémarrage forcé officielle du modèle.",
        "Si aucune réaction ne revient, demandez un diagnostic du circuit d'alimentation."
      ],
      "escalation": "Si l'appareil a été mouillé, est déformé ou sent le brûlé, ne le branchez pas pour les essais.",
      "keywords": "ne démarre pas mort",
      "branches": [],
      "source": null
    },
    {
      "id": "power_pc_boot_loop",
      "title": "Ordinateur redémarre en boucle",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une boucle peut être provoquée par une mise à jour, un pilote, une panne de stockage ou une surchauffe.",
      "checks": [
        "Notez si le redémarrage se produit avant ou après le logo du système.",
        "Débranchez les périphériques externes non essentiels et réessayez une fois."
      ],
      "actions": [
        "Utilisez les options officielles de récupération non destructives si elles sont accessibles.",
        "Sauvegardez les données avant toute réinstallation ou réinitialisation."
      ],
      "escalation": "Si le support de stockage présente des erreurs, privilégiez d'abord la sauvegarde ou la récupération professionnelle.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "power_phone_loop",
      "title": "Téléphone reste sur le logo au démarrage",
      "category": "Démarrage et système",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "important",
      "assessment": "Un blocage sur le logo peut résulter du logiciel ou du matériel; une restauration peut effacer les données.",
      "checks": [
        "Notez si le problème a commencé après une mise à jour, une chute ou un liquide.",
        "Essayez une seule fois le redémarrage forcé décrit pour le modèle."
      ],
      "actions": [
        "Consultez la procédure officielle de mise à jour ou de récupération du fabricant.",
        "Avant une restauration, vérifiez les sauvegardes et le compte requis pour réactiver l'appareil."
      ],
      "escalation": "Après un choc ou liquide, faites examiner le matériel avant de multiplier les essais.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "power_pc_beep",
      "title": "Bips au démarrage du PC",
      "category": "Démarrage et système",
      "devices": [
        "windows_desktop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Les bips de démarrage sont définis par le fabricant de la carte mère; leur signification varie selon le modèle et le firmware.",
      "checks": [
        "Notez le nombre et le rythme des bips.",
        "Identifiez le modèle de l'ordinateur ou de la carte mère sans ouvrir l'alimentation."
      ],
      "actions": [
        "Consultez le manuel correspondant pour interpréter les bips.",
        "Si le manuel indique une panne matérielle, demandez un contrôle du composant concerné."
      ],
      "escalation": "N'ouvrez jamais une alimentation secteur pour chercher l'origine des bips.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "power_date_resets",
      "title": "Heure et date se réinitialisent hors tension",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "La pile d'horloge, les réglages du firmware ou la synchronisation peuvent être en cause; leur emplacement dépend du modèle.",
      "checks": [
        "Vérifiez si l'heure change après extinction complète ou seulement après une absence de réseau.",
        "Activez la synchronisation automatique de l'heure si elle est disponible."
      ],
      "actions": [
        "Vérifiez la date dans les réglages du système et du firmware.",
        "Si le problème revient hors tension, faites contrôler la pile d'horloge selon le modèle."
      ],
      "escalation": "Sur les appareils où la pile n'est pas facilement accessible, confiez l'opération à un technicien.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "liquid_phone",
      "title": "Téléphone ou tablette tombé dans l'eau",
      "category": "Liquide et dommages",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "important",
      "assessment": "Une exposition à l'eau peut endommager des composants même si l'appareil semble fonctionner; la résistance à l'eau n'est pas permanente.",
      "checks": [
        "Débranchez les accessoires si cela peut être fait sans danger.",
        "Observez s'il y a une alerte de liquide, de la chaleur ou une déformation."
      ],
      "actions": [
        "N'essayez pas de charger l'appareil mouillé et laissez-le sécher selon les instructions du fabricant.",
        "Si le liquide a pénétré ou si l'appareil ne fonctionne plus, demandez rapidement une inspection."
      ],
      "escalation": "N'utilisez pas de riz, de chaleur directe ni d'air comprimé pour forcer le séchage.",
      "keywords": "eau téléphone humide liquide",
      "branches": [
        {
          "question": "L'appareil ou son connecteur est-il encore humide ?",
          "answers": [
            {
              "label": "Oui",
              "detail": "Ne le chargez pas. Débranchez les accessoires si cela est sans danger et suivez les consignes de séchage du fabricant."
            },
            {
              "label": "Il semble sec",
              "detail": "Une surface sèche ne garantit pas qu'aucun liquide n'est entré. En cas d'immersion ou de symptômes, faites examiner l'appareil."
            },
            {
              "label": "Je ne sais pas",
              "detail": "Ne forcez pas la charge et consultez la procédure du fabricant."
            }
          ]
        }
      ],
      "source": "liquid"
    },
    {
      "id": "liquid_laptop",
      "title": "Liquide renversé sur un ordinateur portable",
      "category": "Liquide et dommages",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "stop",
      "assessment": "Un liquide peut atteindre la carte ou la batterie et provoquer des dommages ou un court-circuit.",
      "checks": [
        "Si possible sans danger, débranchez l'alimentation et les accessoires.",
        "Notez le type de liquide et les symptômes pour le réparateur."
      ],
      "actions": [
        "Éteignez l'ordinateur si vous pouvez le faire sans danger et cessez de le charger.",
        "Demandez une inspection professionnelle rapidement; protégez les données avant toute intervention destructrice."
      ],
      "escalation": "Ne rallumez pas l'ordinateur pour tester à répétition et n'utilisez pas de sèche-cheveux.",
      "keywords": "café renversé clavier eau",
      "branches": [],
      "source": null
    },
    {
      "id": "liquid_keyboard",
      "title": "Clavier collant après boisson",
      "category": "Liquide et dommages",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une boisson sucrée peut laisser des résidus dans les touches et sous le clavier; un nettoyage extérieur ne garantit pas l'absence de liquide interne.",
      "checks": [
        "Vérifiez si le liquide a touché l'ordinateur lui-même ou seulement un clavier externe.",
        "Notez les touches qui restent bloquées."
      ],
      "actions": [
        "Débranchez le clavier externe et cessez son utilisation s'il est encore humide.",
        "Pour un clavier intégré touché par le liquide, faites inspecter l'ordinateur."
      ],
      "escalation": "N'alimentez pas un appareil encore mouillé.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "liquid_saltwater",
      "title": "Téléphone exposé à l'eau salée",
      "category": "Liquide et dommages",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "important",
      "assessment": "L'eau salée peut laisser des résidus et accélérer la corrosion; un fonctionnement temporaire ne garantit pas l'absence de dommage.",
      "checks": [
        "Vérifiez si de l'eau a pénétré les ouvertures.",
        "Notez depuis quand le contact a eu lieu."
      ],
      "actions": [
        "Cessez de charger l'appareil et débranchez les accessoires si c'est sans danger.",
        "Demandez une inspection rapide adaptée au type de liquide."
      ],
      "escalation": "N'immergez pas l'appareil à nouveau et ne faites pas de démontage improvisé.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "impact_bent_phone",
      "title": "Téléphone plié après un impact",
      "category": "Liquide et dommages",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "stop",
      "assessment": "Un châssis plié peut endommager l'écran, la carte ou la batterie; le redresser à la main peut empirer les dommages.",
      "checks": [
        "Observez si l'écran se décolle ou si le boîtier est chaud.",
        "Vérifiez visuellement si le connecteur est déformé."
      ],
      "actions": [
        "Cessez de charger et d'utiliser l'appareil si le châssis est déformé.",
        "Faites évaluer le châssis, la batterie et les composants."
      ],
      "escalation": "Ne pliez pas l'appareil dans l'autre sens et ne pressez pas la batterie.",
      "keywords": "téléphone tordu plié",
      "branches": [],
      "source": null
    },
    {
      "id": "impact_case_crack",
      "title": "Coque arrière ou châssis fissuré",
      "category": "Liquide et dommages",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "important",
      "assessment": "Une coque fissurée réduit la protection mécanique et peut exposer les composants; l'étanchéité d'origine ne doit plus être supposée.",
      "checks": [
        "Vérifiez si la fissure expose l'intérieur ou soulève la batterie.",
        "Observez s'il y a des éclats, une déformation ou une chaleur anormale."
      ],
      "actions": [
        "Protégez-vous des éclats et évitez l'exposition à l'eau.",
        "Demandez un devis de remplacement de la coque ou du module arrière."
      ],
      "escalation": "Si l'intérieur est exposé ou que la batterie semble touchée, arrêtez l'utilisation.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "heat_under_load",
      "title": "Portable chauffe pendant un jeu",
      "category": "Chaleur et refroidissement",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une hausse de température sous forte charge peut être normale; un ralentissement brutal ou une extinction nécessite une vérification.",
      "checks": [
        "Vérifiez que les entrées d'air ne sont pas bloquées par une surface molle.",
        "Comparez la charge CPU et les températures accessibles avec les limites du fabricant."
      ],
      "actions": [
        "Utilisez l'ordinateur sur une surface dure et laissez les aérations dégagées.",
        "Fermez les tâches inutiles et vérifiez les mises à jour officielles."
      ],
      "escalation": "Si l'appareil s'éteint, sent le brûlé ou chauffe excessivement, arrêtez-le et faites contrôler le refroidissement.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "heat_idle_pc",
      "title": "Ordinateur chaud au repos",
      "category": "Chaleur et refroidissement",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une tâche de fond, un refroidissement obstrué ou un capteur peuvent expliquer la chaleur au repos.",
      "checks": [
        "Vérifiez l'utilisation du processeur dans le gestionnaire de tâches ou le moniteur système.",
        "Observez si les ventilateurs tournent sans bloquer leurs ouvertures."
      ],
      "actions": [
        "Fermez les tâches anormalement actives et redémarrez.",
        "Si la charge est faible mais que la chaleur reste élevée, faites contrôler le refroidissement."
      ],
      "escalation": "N'ouvrez pas l'alimentation secteur et arrêtez l'appareil en cas d'odeur ou fumée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "heat_fan_loud",
      "title": "Ventilateur très bruyant",
      "category": "Chaleur et refroidissement",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un ventilateur bruyant peut réagir à une charge élevée, à des ouvertures obstruées ou à une usure mécanique.",
      "checks": [
        "Vérifiez la charge CPU et si le bruit change après la fermeture des applications lourdes.",
        "Écoutez si le bruit ressemble à un frottement mécanique plutôt qu'à un souffle régulier."
      ],
      "actions": [
        "Dégagez les aérations extérieures et utilisez une surface adaptée.",
        "Un frottement persistant ou un ventilateur défaillant doit être inspecté ou remplacé."
      ],
      "escalation": "N'insérez pas d'objet dans le ventilateur et ne bloquez pas ses pales.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "heat_fan_stopped",
      "title": "Ventilateur ne semble pas tourner",
      "category": "Chaleur et refroidissement",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Certains ventilateurs s'arrêtent volontairement à faible charge; l'absence de rotation seule ne prouve pas une panne.",
      "checks": [
        "Vérifiez les caractéristiques du modèle et si l'appareil signale une erreur de ventilateur.",
        "Observez s'il y a une surchauffe ou une extinction sous utilisation normale."
      ],
      "actions": [
        "Vérifiez les outils de diagnostic officiels du fabricant.",
        "Si un défaut de ventilation est confirmé, faites remplacer le ventilateur approprié."
      ],
      "escalation": "N'imposez pas une charge prolongée pour tester un appareil qui surchauffe déjà.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "heat_shuts_down",
      "title": "Arrêt automatique après surchauffe",
      "category": "Chaleur et refroidissement",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Une extinction associée à une forte chaleur peut être une protection thermique, mais la cause doit être identifiée.",
      "checks": [
        "Notez si le problème apparaît en charge ou au repos.",
        "Vérifiez que les aérations et la surface d'utilisation sont dégagées."
      ],
      "actions": [
        "Éteignez et laissez refroidir naturellement.",
        "Faites contrôler le système de refroidissement si l'arrêt se répète."
      ],
      "escalation": "N'essayez pas de refroidir l'appareil au congélateur ni avec un liquide.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "heat_phone_sun",
      "title": "Téléphone surchauffé au soleil",
      "category": "Chaleur et refroidissement",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Le soleil, la charge et les applications intensives peuvent faire augmenter la température d'un appareil mobile.",
      "checks": [
        "Vérifiez si un avertissement de température est affiché.",
        "Notez si la chaleur diminue après arrêt de la charge."
      ],
      "actions": [
        "Placez l'appareil à l'ombre dans un endroit tempéré et débranchez-le si c'est sans danger.",
        "Attendez qu'il revienne à une température normale avant de reprendre l'utilisation."
      ],
      "escalation": "En cas de gonflement, fumée ou odeur suspecte, cessez l'utilisation et demandez de l'aide.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "heat_vent_dust",
      "title": "Aérations visiblement poussiéreuses",
      "category": "Chaleur et refroidissement",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Des aérations obstruées peuvent gêner le refroidissement; l'état interne n'est pas visible de l'extérieur.",
      "checks": [
        "Éteignez l'appareil et vérifiez les ouvertures accessibles.",
        "Observez si le fabricant fournit une procédure de nettoyage externe."
      ],
      "actions": [
        "Nettoyez seulement les surfaces accessibles selon le guide du fabricant.",
        "Si le problème persiste, demandez un nettoyage interne professionnel."
      ],
      "escalation": "Ne soufflez pas de liquide ou n'insérez pas d'outil à l'intérieur du système.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "heat_smell",
      "title": "Odeur de brûlé ou fumée",
      "category": "Chaleur et refroidissement",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "stop",
      "assessment": "Une odeur de brûlé ou de la fumée nécessite l'arrêt immédiat des essais; la pièce en cause n'est pas identifiable à distance.",
      "checks": [
        "Ne touchez pas une zone brûlante et ne cherchez pas à ouvrir l'appareil.",
        "Évaluez seulement s'il est possible de couper l'alimentation sans danger."
      ],
      "actions": [
        "Arrêtez l'utilisation et éloignez-vous si la situation est dangereuse.",
        "En cas de fumée ou d'incendie, contactez les services d'urgence; sinon faites inspecter l'appareil."
      ],
      "escalation": "Ne remettez pas l'appareil sous tension avant inspection.",
      "keywords": "fumée odeur brûlé",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_smart_critical",
      "title": "Alerte SMART ou NVMe critique",
      "category": "Stockage et données",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Une alerte critique du contrôleur de stockage peut indiquer une défaillance; les données doivent être protégées avant d'autres essais.",
      "checks": [
        "Vérifiez quel disque a produit l'alerte dans le rapport ou l'outil du fabricant.",
        "Déterminez si les données importantes existent déjà dans une sauvegarde."
      ],
      "actions": [
        "Sauvegardez immédiatement les données accessibles si le disque répond normalement.",
        "Demandez un diagnostic et prévoyez le remplacement du disque si l'alerte est confirmée."
      ],
      "escalation": "Si le disque clique, disparaît ou devient inaccessible, arrêtez les tentatives répétées et contactez un spécialiste en récupération.",
      "keywords": "smart disque ssd panne",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_clicking",
      "title": "Disque dur émet des clics répétitifs",
      "category": "Stockage et données",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Des clics répétés d'un disque dur mécanique peuvent signaler un problème matériel; un bruit normal ne suffit pas à établir un diagnostic.",
      "checks": [
        "Vérifiez si le bruit provient réellement du disque et s'il est accompagné de ralentissements ou de déconnexions.",
        "Ne poursuivez pas de tests intensifs sur un disque qui se déconnecte."
      ],
      "actions": [
        "Si les données sont critiques et non sauvegardées, éteignez l'appareil et consultez un spécialiste.",
        "Si le disque reste stable et que les données ne sont pas critiques, sauvegardez sans tarder."
      ],
      "escalation": "N'ouvrez pas le disque et ne le placez pas au congélateur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_not_detected",
      "title": "SSD ou disque non détecté",
      "category": "Stockage et données",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Un disque absent peut venir d'une connexion, de l'alimentation, du firmware ou du disque lui-même.",
      "checks": [
        "Vérifiez s'il apparaît dans l'outil de gestion des disques et dans les informations du fabricant.",
        "Pour un disque externe, essayez un câble et un port compatibles."
      ],
      "actions": [
        "Si le disque apparaît sans lettre, demandez de l'aide avant toute initialisation.",
        "Si les données sont importantes, faites diagnostiquer le support avant de le remplacer ou reformater."
      ],
      "escalation": "N'initialisez pas, ne formatez pas et n'écrivez pas sur un disque contenant des données à récupérer.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_full",
      "title": "Stockage presque plein",
      "category": "Stockage et données",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un volume presque plein peut empêcher des mises à jour ou ralentir certaines opérations; cela ne mesure pas la santé physique du disque.",
      "checks": [
        "Consultez l'espace libre et les catégories de stockage du système.",
        "Repérez les applications ou téléchargements volumineux que vous reconnaissez."
      ],
      "actions": [
        "Déplacez ou supprimez seulement les fichiers dont vous êtes certain de ne plus avoir besoin, après sauvegarde.",
        "Utilisez le nettoyage intégré du système plutôt qu'un effacement aveugle."
      ],
      "escalation": "Ne supprimez pas de fichiers système ou personnels au hasard.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_external_disconnect",
      "title": "Disque externe se déconnecte",
      "category": "Stockage et données",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un câble, un port, une alimentation insuffisante ou le disque peuvent provoquer des déconnexions.",
      "checks": [
        "Essayez un autre câble et un autre port compatibles sans multiplier les essais si le disque clique.",
        "Vérifiez si une alimentation externe prévue par le fabricant est connectée."
      ],
      "actions": [
        "Sauvegardez les données si le disque reste stable.",
        "Remplacez l'accessoire défectueux ou faites diagnostiquer le disque si les coupures persistent."
      ],
      "escalation": "Ne débranchez pas pendant une écriture; si les données sont critiques, évitez les tests répétés.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_readonly",
      "title": "Carte mémoire ou disque en lecture seule",
      "category": "Stockage et données",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un verrou physique, des permissions ou une défaillance peuvent empêcher l'écriture.",
      "checks": [
        "Sur une carte SD, vérifiez le commutateur de verrouillage s'il existe.",
        "Essayez la lecture sur un autre appareil compatible."
      ],
      "actions": [
        "Copiez les données accessibles vers un autre support.",
        "Vérifiez les permissions et l'état du support avant de décider d'un remplacement."
      ],
      "escalation": "Ne formatez pas le support avant d'avoir récupéré les données nécessaires.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_deleted",
      "title": "Fichier supprimé par erreur",
      "category": "Stockage et données",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un fichier supprimé peut être dans la corbeille ou une sauvegarde; sa récupération n'est jamais garantie.",
      "checks": [
        "Vérifiez la corbeille et les sauvegardes existantes.",
        "Déterminez si le fichier était synchronisé avec un service disposant d'un historique."
      ],
      "actions": [
        "Restaurez depuis une sauvegarde ou la corbeille si disponible.",
        "Si le fichier est critique et absent des sauvegardes, limitez les écritures sur le disque et consultez un spécialiste."
      ],
      "escalation": "N'installez pas d'outil de récupération sur le disque dont vous essayez de récupérer les données.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_encrypted_key",
      "title": "Disque chiffré demande une clé de récupération",
      "category": "Stockage et données",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Une clé de récupération peut être requise après une modification ou un incident; le chiffrement protège les données et ne doit pas être contourné.",
      "checks": [
        "Vérifiez les comptes et emplacements où vous avez enregistré la clé de récupération.",
        "Comparez l'identifiant de clé affiché avec celui de votre sauvegarde."
      ],
      "actions": [
        "Saisissez la clé correspondante obtenue par une voie officielle.",
        "Si vous n'avez pas la clé, consultez le support du fabricant ou de l'organisation concernée."
      ],
      "escalation": "Sans clé valable, la récupération peut être impossible; ne réinitialisez pas avant d'avoir évalué les données à conserver.",
      "keywords": "bitlocker filevault clé récupération",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_phone_full",
      "title": "Téléphone plein et sauvegarde impossible",
      "category": "Stockage et données",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Un manque d'espace peut bloquer des mises à jour ou des sauvegardes, sans signifier une panne physique du stockage.",
      "checks": [
        "Consultez les catégories de stockage et vérifiez la taille disponible pour la sauvegarde.",
        "Identifiez les vidéos ou téléchargements déjà sauvegardés ailleurs."
      ],
      "actions": [
        "Copiez les données importantes vers une destination fiable puis vérifiez la copie.",
        "Supprimez uniquement les éléments dont vous avez confirmé la sauvegarde ou dont vous n'avez plus besoin."
      ],
      "escalation": "Ne réinitialisez pas l'appareil pour récupérer de l'espace avant d'avoir sécurisé les données.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_flash_wear",
      "title": "Endurance SSD déclarée élevée",
      "category": "Stockage et données",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le pourcentage d'endurance NVMe indiqué par le contrôleur reflète un indicateur d'usure, pas une date de panne certaine.",
      "checks": [
        "Vérifiez la source et le modèle du disque dans l'outil du fabricant.",
        "Contrôlez si des alertes critiques ou des erreurs sont aussi présentes."
      ],
      "actions": [
        "Maintenez une sauvegarde vérifiée.",
        "Prévoyez un remplacement si le fabricant le recommande ou si des alertes apparaissent."
      ],
      "escalation": "Une valeur normale ne garantit pas l'absence de panne et une valeur élevée n'indique pas un jour précis de défaillance.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_no_space_update",
      "title": "Mise à jour bloquée faute d'espace",
      "category": "Stockage et données",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une mise à jour a besoin d'espace libre temporaire; l'espace requis dépend du système.",
      "checks": [
        "Consultez l'espace libre indiqué par le système.",
        "Vérifiez si le téléchargement ou la mise à jour affiche un code précis."
      ],
      "actions": [
        "Libérez de l'espace avec les outils officiels et uniquement sur les fichiers que vous pouvez supprimer.",
        "Redémarrez et relancez la mise à jour après sauvegarde."
      ],
      "escalation": "N'effacez pas des dossiers système pour gagner de l'espace.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_backup_failed",
      "title": "Sauvegarde ne se termine pas",
      "category": "Stockage et données",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un manque d'espace, un accès réseau ou une erreur du support peuvent interrompre une sauvegarde.",
      "checks": [
        "Notez le message et vérifiez l'espace de destination.",
        "Vérifiez que le support ou le service est accessible."
      ],
      "actions": [
        "Essayez une autre destination fiable et vérifiez que les fichiers sauvegardés s'ouvrent.",
        "Consultez la documentation du logiciel de sauvegarde pour le code affiché."
      ],
      "escalation": "Ne supprimez pas l'unique copie avant d'avoir vérifié la nouvelle sauvegarde.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_corrupt_files",
      "title": "Fichiers soudainement illisibles",
      "category": "Stockage et données",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une corruption peut toucher un fichier, le système de fichiers ou le support; elle ne prouve pas à elle seule une panne du SSD.",
      "checks": [
        "Comparez plusieurs fichiers et une sauvegarde antérieure.",
        "Vérifiez les alertes de stockage réellement disponibles."
      ],
      "actions": [
        "Sauvegardez les données encore accessibles.",
        "Restaurez les fichiers depuis une sauvegarde saine et demandez un diagnostic si les erreurs se répètent."
      ],
      "escalation": "Les outils de réparation du disque peuvent modifier les données : sauvegardez avant utilisation.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "disk_slow_copy",
      "title": "Copie de fichiers très lente",
      "category": "Stockage et données",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "La vitesse de copie dépend des ports, du câble, du type de fichiers, du support et de la charge du système.",
      "checks": [
        "Comparez avec un autre port et un câble compatible.",
        "Vérifiez si le ralentissement concerne de nombreux petits fichiers ou tous les transferts."
      ],
      "actions": [
        "Libérez de l'espace et évitez les tâches concurrentes pendant la copie.",
        "Si les déconnexions ou erreurs accompagnent la lenteur, sauvegardez et faites tester le support."
      ],
      "escalation": "Une vitesse lente seule ne démontre pas que le disque est usé.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "wifi_no_network",
      "title": "Aucun réseau Wi-Fi visible",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le mode avion, l'adaptateur, les réglages ou le routeur peuvent empêcher la détection des réseaux.",
      "checks": [
        "Vérifiez le mode avion et l'activation du Wi-Fi.",
        "Comparez la liste avec un autre appareil au même endroit."
      ],
      "actions": [
        "Redémarrez l'appareil et le routeur selon les instructions du fabricant.",
        "Sur ordinateur, vérifiez que l'adaptateur Wi-Fi est activé dans les réglages système."
      ],
      "escalation": "Si aucun réseau n'apparaît sur un seul appareil malgré les vérifications, faites contrôler son adaptateur.",
      "keywords": "internet wifi invisible",
      "branches": [],
      "source": null
    },
    {
      "id": "wifi_one_network_missing",
      "title": "Un seul réseau Wi-Fi n'apparaît pas",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "La portée, les bandes prises en charge, le nom masqué ou les réglages du routeur peuvent expliquer l'absence d'un réseau précis.",
      "checks": [
        "Vérifiez si un autre appareil voit le réseau au même endroit.",
        "Rapprochez-vous du point d'accès sans modifier sa configuration."
      ],
      "actions": [
        "Redémarrez le routeur et vérifiez que sa bande est compatible avec l'appareil.",
        "Si le réseau est volontairement masqué, utilisez les paramètres fournis par son administrateur."
      ],
      "escalation": "Ne modifiez pas les réglages d'un réseau que vous n'administrez pas.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "wifi_wrong_password",
      "title": "Mot de passe Wi-Fi refusé",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une erreur de saisie, un ancien mot de passe enregistré ou un réglage de sécurité incompatible peuvent être en cause.",
      "checks": [
        "Vérifiez le nom du réseau et la casse du mot de passe auprès de son propriétaire.",
        "Vérifiez si un autre appareil se connecte avec les mêmes informations."
      ],
      "actions": [
        "Oubliez ce réseau dans les réglages puis reconnectez-vous avec le bon mot de passe.",
        "Si tous les appareils échouent, consultez l'administrateur du routeur."
      ],
      "escalation": "Ne demandez pas le mot de passe à DeviceAtlas et ne le collez pas dans un rapport.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "wifi_connected_no_internet",
      "title": "Wi-Fi connecté mais pas d'Internet",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "La liaison Wi-Fi peut fonctionner alors que l'accès Internet, le DNS ou le portail du réseau pose problème.",
      "checks": [
        "Essayez plusieurs sites et un autre appareil sur le même réseau.",
        "Vérifiez si une page de connexion au réseau est nécessaire."
      ],
      "actions": [
        "Redémarrez le routeur si vous en êtes responsable.",
        "Si seul cet appareil est touché, oubliez puis rejoignez le réseau après avoir vérifié les identifiants."
      ],
      "escalation": "Si tous les appareils sont touchés, contactez le fournisseur ou l'administrateur réseau.",
      "keywords": "",
      "branches": [
        {
          "question": "D'autres appareils sur le même réseau ont-ils aussi le problème ?",
          "answers": [
            {
              "label": "Oui, plusieurs appareils",
              "detail": "Le routeur ou la connexion du fournisseur est une piste; vérifiez-les sans réinitialiser la configuration au hasard."
            },
            {
              "label": "Non, un seul appareil",
              "detail": "Les réglages ou la connexion de cet appareil méritent d'être vérifiés; cela ne confirme pas une panne matérielle."
            },
            {
              "label": "Je ne sais pas",
              "detail": "Essayez un second appareil sur le même réseau avant de conclure."
            }
          ]
        }
      ],
      "source": null
    },
    {
      "id": "wifi_disconnecting",
      "title": "Wi-Fi se déconnecte régulièrement",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une couverture faible, une économie d'énergie, un routeur ou un pilote peuvent provoquer des coupures.",
      "checks": [
        "Comparez le comportement près du routeur et à distance.",
        "Vérifiez si d'autres appareils perdent aussi le réseau."
      ],
      "actions": [
        "Installez les mises à jour officielles du système et du pilote si applicable.",
        "Si les coupures concernent tous les appareils, vérifiez le routeur et son alimentation."
      ],
      "escalation": "Un adaptateur peut être défectueux si les coupures persistent sur plusieurs réseaux connus.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "wifi_slow_one",
      "title": "Internet lent sur un seul appareil",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "La distance, la bande Wi-Fi, une tâche en arrière-plan ou un problème de logiciel peuvent réduire le débit d'un appareil.",
      "checks": [
        "Comparez les débits à proximité du routeur avec un autre appareil.",
        "Vérifiez les téléchargements ou synchronisations en cours."
      ],
      "actions": [
        "Fermez les transferts non essentiels et redémarrez l'appareil.",
        "Vérifiez les mises à jour officielles de l'adaptateur si le problème persiste."
      ],
      "escalation": "Une mesure de débit ne permet pas de conclure à une panne matérielle.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "wifi_captive_portal",
      "title": "Wi-Fi public sans page de connexion",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Certains réseaux demandent une page d'acceptation ou de connexion avant l'accès Internet.",
      "checks": [
        "Vérifiez si le système affiche une notification de connexion au réseau.",
        "Ouvrez le navigateur pour voir si le portail apparaît."
      ],
      "actions": [
        "Reconnectez-vous au réseau public et suivez les instructions fournies sur place.",
        "Si la page n'apparaît toujours pas, demandez les paramètres à l'administrateur du réseau."
      ],
      "escalation": "Ne saisissez jamais de mot de passe personnel sur une page dont vous ne vérifiez pas la légitimité.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "wifi_windows_missing",
      "title": "Bouton Wi-Fi disparu dans Windows",
      "category": "Wi-Fi et réseau",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Une carte désactivée, un pilote ou une panne de l'adaptateur peuvent masquer l'option Wi-Fi.",
      "checks": [
        "Vérifiez le mode avion et les adaptateurs réseau dans les paramètres Windows.",
        "Consultez le Gestionnaire de périphériques pour un éventuel code d'erreur."
      ],
      "actions": [
        "Redémarrez et installez le pilote recommandé par le fabricant du PC.",
        "Si l'adaptateur n'est toujours pas reconnu, demandez un diagnostic matériel."
      ],
      "escalation": "Ne téléchargez pas de pilotes depuis une source non vérifiée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "wifi_mac_disabled",
      "title": "Wi-Fi désactivé ou indisponible sur Mac",
      "category": "Wi-Fi et réseau",
      "devices": [
        "mac_laptop",
        "mac_desktop"
      ],
      "severity": "normal",
      "assessment": "Le problème peut venir des réglages macOS, d'un profil réseau ou du matériel.",
      "checks": [
        "Vérifiez le Wi-Fi dans les réglages macOS et essayez un autre réseau.",
        "Recherchez un message de diagnostic réseau proposé par macOS."
      ],
      "actions": [
        "Redémarrez et appliquez les mises à jour macOS disponibles.",
        "Utilisez les diagnostics officiels Apple si le Wi-Fi reste indisponible."
      ],
      "escalation": "Après une chute ou un liquide, faites aussi vérifier le matériel.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "wifi_phone_hotspot",
      "title": "Partage de connexion invisible",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "Le partage peut dépendre des réglages, de l'abonnement mobile et de la compatibilité du second appareil.",
      "checks": [
        "Vérifiez que les données mobiles et le partage de connexion sont activés.",
        "Essayez de détecter le partage avec un autre appareil à proximité."
      ],
      "actions": [
        "Désactivez puis réactivez le partage et vérifiez son mot de passe dans les réglages.",
        "Consultez l'opérateur si le partage est limité par l'abonnement."
      ],
      "escalation": "N'affichez pas votre mot de passe de partage dans un rapport.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "mobile_no_service",
      "title": "Téléphone affiche aucun service",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "L'absence de réseau mobile peut venir de la couverture, de la carte SIM, du compte opérateur ou de l'appareil.",
      "checks": [
        "Vérifiez le mode avion et la couverture à un autre endroit.",
        "Demandez à l'opérateur s'il existe une panne ou une suspension de ligne."
      ],
      "actions": [
        "Redémarrez et vérifiez les mises à jour de l'opérateur proposées officiellement.",
        "Si le problème persiste, contactez l'opérateur pour tester la SIM ou l'eSIM."
      ],
      "escalation": "Un réglage réseau réinitialisé peut effacer des réseaux enregistrés; vérifiez les conséquences avant de le lancer.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "mobile_sim_missing",
      "title": "Carte SIM non reconnue",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "Une SIM endommagée, un tiroir déformé ou un problème d'opérateur peuvent empêcher la détection.",
      "checks": [
        "Vérifiez si un message précise que la SIM est absente ou non valide.",
        "Si le modèle possède un tiroir accessible, consultez la procédure officielle avant toute manipulation."
      ],
      "actions": [
        "Demandez à l'opérateur de vérifier ou remplacer la SIM.",
        "Pour une eSIM, utilisez la procédure officielle de l'opérateur avant de la supprimer."
      ],
      "escalation": "Ne forcez pas un tiroir coincé et ne supprimez pas une eSIM sans savoir comment la réactiver.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "mobile_calls_fail",
      "title": "Données mobiles fonctionnent mais appels échouent",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "Les appels peuvent dépendre de la couverture, de la configuration vocale et de l'opérateur, même si les données fonctionnent.",
      "checks": [
        "Vérifiez si les appels échouent avec plusieurs correspondants et dans plusieurs lieux.",
        "Consultez les alertes ou restrictions du compte opérateur."
      ],
      "actions": [
        "Redémarrez et vérifiez les réglages d'appel proposés par l'opérateur.",
        "Contactez l'opérateur si les appels restent impossibles."
      ],
      "escalation": "En urgence, utilisez un autre moyen d'appel disponible si nécessaire.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "mobile_gps_wrong",
      "title": "Localisation GPS imprécise",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Le signal satellite, les autorisations ou l'environnement peuvent affecter la précision sans que le capteur soit nécessairement cassé.",
      "checks": [
        "Vérifiez les autorisations de localisation de l'application.",
        "Essayez dehors, à l'écart des bâtiments, avec une autre application fiable."
      ],
      "actions": [
        "Activez les options de précision disponibles et mettez à jour le système.",
        "Si plusieurs applications restent imprécises à l'extérieur, contactez le support du fabricant."
      ],
      "escalation": "Ne divulguez pas votre position précise dans un rapport partagé sans nécessité.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "bluetooth_no_pair",
      "title": "Accessoire Bluetooth ne s'associe pas",
      "category": "Bluetooth et périphériques",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le mode association, une connexion existante ou une incompatibilité peuvent empêcher l'association.",
      "checks": [
        "Vérifiez que l'accessoire est chargé et en mode association.",
        "Vérifiez s'il est déjà connecté à un autre appareil."
      ],
      "actions": [
        "Oubliez l'ancien jumelage puis associez de nouveau selon le manuel de l'accessoire.",
        "Essayez l'accessoire avec un autre appareil compatible."
      ],
      "escalation": "Si seul un appareil ne voit aucun accessoire, faites vérifier son Bluetooth.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "bluetooth_cuts",
      "title": "Son Bluetooth qui coupe",
      "category": "Bluetooth et périphériques",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Les interférences, la distance, la batterie ou le profil audio peuvent provoquer des coupures.",
      "checks": [
        "Rapprochez l'accessoire et vérifiez sa charge.",
        "Comparez avec un autre accessoire ou une autre source audio."
      ],
      "actions": [
        "Réassociez l'accessoire et mettez son logiciel à jour si le fabricant le permet.",
        "Réduisez les obstacles et testez à un autre endroit."
      ],
      "escalation": "Une coupure en un seul lieu ne démontre pas une panne matérielle.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "usb_device_missing",
      "title": "Clé ou périphérique USB non reconnu",
      "category": "Bluetooth et périphériques",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le câble, le port, le pilote ou le périphérique peuvent être en cause.",
      "checks": [
        "Essayez un autre port et un autre appareil USB connu fonctionnel.",
        "Pour un disque, vérifiez s'il apparaît dans l'outil système sans l'initialiser."
      ],
      "actions": [
        "Redémarrez et consultez le message du gestionnaire de périphériques.",
        "Essayez le périphérique sur un autre ordinateur si cela ne risque pas ses données."
      ],
      "escalation": "Ne formatez pas un support contenant des données à récupérer.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "usb_hub_power",
      "title": "Périphériques échouent seulement sur un hub USB",
      "category": "Bluetooth et périphériques",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un hub peut manquer d'alimentation ou être incompatible avec certains périphériques ou câbles.",
      "checks": [
        "Branchez chaque périphérique directement sur l'ordinateur pour comparer.",
        "Vérifiez si le hub demande une alimentation externe."
      ],
      "actions": [
        "Utilisez le bloc d'alimentation prévu par le fabricant du hub.",
        "Remplacez le hub ou le câble s'il est identifié comme défectueux."
      ],
      "escalation": "Ne branchez pas un accessoire noirci ou qui chauffe anormalement.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "usb_c_video",
      "title": "Écran USB-C ne s'allume pas",
      "category": "Bluetooth et périphériques",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un port USB-C ne prend pas automatiquement en charge la sortie vidéo; le câble et l'écran doivent aussi être compatibles.",
      "checks": [
        "Vérifiez les caractéristiques du port et le mode vidéo pris en charge par le fabricant.",
        "Essayez un câble certifié pour la sortie vidéo et sélectionnez la bonne entrée écran."
      ],
      "actions": [
        "Branchez l'écran sur un port et un câble dont la compatibilité est confirmée.",
        "Testez un autre écran pour isoler le problème."
      ],
      "escalation": "Ne supposez pas qu'un port USB-C endommagé est la seule cause.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "ethernet_no_link",
      "title": "Câble Ethernet branché sans connexion",
      "category": "Wi-Fi et réseau",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le câble, le port, le routeur ou la configuration réseau peuvent être en cause.",
      "checks": [
        "Essayez un câble et un port du routeur connus fonctionnels.",
        "Vérifiez l'état de l'adaptateur Ethernet dans le système."
      ],
      "actions": [
        "Redémarrez l'ordinateur et le routeur si vous le gérez.",
        "Installez le pilote officiel si l'adaptateur signale une erreur."
      ],
      "escalation": "Consultez l'administrateur sur les réseaux d'école ou d'entreprise.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "printer_not_found",
      "title": "Imprimante non détectée",
      "category": "Bluetooth et périphériques",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "L'imprimante peut être hors ligne, sur un autre réseau ou nécessiter son pilote.",
      "checks": [
        "Vérifiez son alimentation et le réseau ou câble utilisé.",
        "Vérifiez si un autre appareil peut l'imprimer."
      ],
      "actions": [
        "Redémarrez l'imprimante et ajoutez-la depuis les réglages système.",
        "Installez le pilote officiel correspondant au modèle si nécessaire."
      ],
      "escalation": "Ne supprimez pas de fichiers personnels pour résoudre une file d'impression bloquée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "printer_queue",
      "title": "Documents bloqués dans la file d'impression",
      "category": "Bluetooth et périphériques",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un travail bloqué ou une imprimante hors ligne peut empêcher les travaux suivants.",
      "checks": [
        "Ouvrez la file d'impression et repérez les documents en attente.",
        "Vérifiez le papier, les erreurs et l'état de l'imprimante."
      ],
      "actions": [
        "Annulez le travail bloqué si vous êtes autorisé à le faire, puis relancez-le.",
        "Redémarrez l'imprimante si la file reste bloquée."
      ],
      "escalation": "Sur une imprimante partagée, contactez son administrateur avant de supprimer d'autres travaux.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "audio_no_sound",
      "title": "Aucun son sur les haut-parleurs",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le volume, la sortie choisie, une application ou le haut-parleur peuvent être responsables.",
      "checks": [
        "Vérifiez le volume et le mode silencieux.",
        "Essayez une autre application et vérifiez la sortie audio sélectionnée."
      ],
      "actions": [
        "Déconnectez les appareils Bluetooth pour vérifier si le son revient sur les haut-parleurs.",
        "Redémarrez puis consultez les réglages audio du système."
      ],
      "escalation": "Si aucun son ne sort malgré des écouteurs fonctionnels et après une chute, faites inspecter l'appareil.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "audio_headphones_only",
      "title": "Son dans le casque mais pas dans le haut-parleur",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une sortie audio mal sélectionnée ou un haut-parleur défectueux sont possibles; la comparaison avec le casque aide à isoler le problème.",
      "checks": [
        "Débranchez le casque et sélectionnez les haut-parleurs internes.",
        "Essayez plusieurs applications et vérifiez le volume."
      ],
      "actions": [
        "Redémarrez l'appareil et vérifiez les mises à jour officielles.",
        "Si le casque fonctionne mais pas les haut-parleurs internes, demandez un contrôle."
      ],
      "escalation": "Après une exposition à l'eau, cessez la charge et suivez la procédure adaptée au modèle.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "audio_distorted",
      "title": "Son saturé ou grésillant",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "La source, un volume trop élevé, un fichier ou un haut-parleur endommagé peuvent déformer le son.",
      "checks": [
        "Comparez plusieurs fichiers et niveaux de volume.",
        "Testez un casque ou un autre haut-parleur si possible."
      ],
      "actions": [
        "Réduisez le volume et désactivez les effets audio pour comparer.",
        "Si un seul haut-parleur grésille avec toutes les sources, faites le contrôler."
      ],
      "escalation": "N'introduisez pas d'objet dans la grille du haut-parleur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "audio_earpiece",
      "title": "On entend mal les appels à l'oreille",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "Le volume d'appel, la grille ou le haut-parleur d'écoute peuvent être en cause.",
      "checks": [
        "Augmentez le volume pendant un appel et comparez avec le mode haut-parleur.",
        "Vérifiez si une coque ou une protection couvre la grille."
      ],
      "actions": [
        "Nettoyez l'extérieur uniquement selon les consignes du fabricant.",
        "Si la voix reste faible avec plusieurs appels, demandez un contrôle de l'écouteur."
      ],
      "escalation": "N'insérez pas d'objet ou de liquide dans la grille.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "micro_not_working",
      "title": "Microphone ne capte pas la voix",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une permission, la mauvaise entrée sélectionnée ou le microphone peuvent être en cause.",
      "checks": [
        "Vérifiez l'accès au microphone pour l'application concernée.",
        "Enregistrez un test avec une autre application et vérifiez l'entrée sélectionnée."
      ],
      "actions": [
        "Autorisez le microphone pour l'application si vous le souhaitez.",
        "Débranchez les accessoires et redémarrez; si aucun micro ne fonctionne, faites diagnostiquer l'appareil."
      ],
      "escalation": "Sur un appareil géré par une école ou entreprise, certaines permissions peuvent être administrées.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "micro_one_app",
      "title": "Micro fonctionne partout sauf dans une application",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une permission ou une configuration propre à l'application est plus probable qu'une panne générale si les autres applications enregistrent correctement.",
      "checks": [
        "Testez l'enregistrement dans l'outil système.",
        "Vérifiez le microphone sélectionné et les permissions de l'application concernée."
      ],
      "actions": [
        "Modifiez les réglages de cette application et mettez-la à jour.",
        "Si nécessaire, réinstallez-la après avoir vérifié les données et comptes à conserver."
      ],
      "escalation": "Ne réinitialisez pas l'appareil entier pour une seule application sans autre indice.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "micro_call_muffled",
      "title": "Correspondant entend une voix étouffée",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "Une coque, une grille obstruée, le réseau ou un microphone peuvent altérer la voix en appel.",
      "checks": [
        "Retirez la coque et comparez un appel avec un enregistrement vocal.",
        "Vérifiez si le problème se produit avec plusieurs correspondants."
      ],
      "actions": [
        "Nettoyez les ouvertures extérieures selon le guide du fabricant.",
        "Si l'enregistrement est aussi étouffé, faites contrôler le microphone."
      ],
      "escalation": "N'utilisez pas de pointe ou de liquide dans les ouvertures.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "audio_bluetooth_wrong",
      "title": "Son sort du mauvais appareil",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le système peut sélectionner automatiquement un casque, un écran HDMI ou une autre sortie audio.",
      "checks": [
        "Vérifiez la sortie choisie dans les réglages sonores.",
        "Déconnectez temporairement l'accessoire Bluetooth ou l'écran pour comparer."
      ],
      "actions": [
        "Sélectionnez explicitement la sortie désirée.",
        "Réassociez l'accessoire si la sélection change de manière imprévue."
      ],
      "escalation": "Les noms des menus varient selon le système et la version.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "camera_black",
      "title": "Caméra affiche une image noire",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une permission, un cache, une application ou la caméra peuvent empêcher l'image.",
      "checks": [
        "Vérifiez si un cache physique ou un obturateur logiciel couvre la caméra.",
        "Essayez la caméra dans une autre application autorisée."
      ],
      "actions": [
        "Activez l'accès caméra pour l'application souhaitée et redémarrez.",
        "Si l'image reste noire partout, faites vérifier la caméra."
      ],
      "escalation": "Un écran noir dans une seule application n'établit pas une panne matérielle.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "camera_blurry",
      "title": "Caméra floue en permanence",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une protection sale, la mise au point ou un objectif endommagé peuvent rendre l'image floue.",
      "checks": [
        "Nettoyez l'extérieur de l'objectif avec une méthode adaptée du fabricant.",
        "Comparez la caméra avant et arrière ou plusieurs distances."
      ],
      "actions": [
        "Retirez une protection d'objectif qui gêne la mise au point.",
        "Si le flou persiste avec toutes les applications, faites examiner le module caméra."
      ],
      "escalation": "Ne tentez pas d'ouvrir l'objectif ou de gratter une lentille fissurée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "camera_glass_cracked",
      "title": "Vitre de caméra fissurée",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Une vitre fissurée est un dommage physique; l'objectif ou le capteur peuvent également être touchés.",
      "checks": [
        "Vérifiez si les photos présentent du flou ou des reflets.",
        "Observez si des éclats ou une ouverture exposent l'intérieur."
      ],
      "actions": [
        "Évitez l'humidité et demandez un devis pour la vitre ou le module compatible.",
        "Sauvegardez les photos importantes."
      ],
      "escalation": "N'appliquez pas de colle sur l'objectif et ne supposez pas que l'étanchéité est intacte.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "camera_permission_windows",
      "title": "Webcam refusée dans Windows",
      "category": "Son, micro et caméra",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Windows peut bloquer l'accès caméra à une application même si la webcam fonctionne.",
      "checks": [
        "Vérifiez les autorisations caméra dans les paramètres de confidentialité Windows.",
        "Testez l'application Caméra ou une autre application autorisée."
      ],
      "actions": [
        "Autorisez uniquement les applications auxquelles vous souhaitez donner accès.",
        "Si la webcam n'apparaît pas, vérifiez le pilote et le commutateur physique éventuel."
      ],
      "escalation": "Sur un PC géré, consultez l'administrateur si les paramètres sont verrouillés.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "camera_busy",
      "title": "Caméra déjà utilisée par une autre application",
      "category": "Son, micro et caméra",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une autre application peut garder la caméra occupée ou empêcher une seconde application d'y accéder.",
      "checks": [
        "Fermez les appels vidéo et applications susceptibles d'utiliser la caméra.",
        "Vérifiez si l'indicateur lumineux reste allumé."
      ],
      "actions": [
        "Relancez l'application souhaitée puis redémarrez si nécessaire.",
        "Mettez à jour les applications concernées."
      ],
      "escalation": "Si la caméra reste active sans raison identifiable, vérifiez les permissions et la sécurité du système.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "camera_no_focus_after_drop",
      "title": "Caméra ne fait plus la mise au point après chute",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Un choc peut endommager le mécanisme de mise au point ou la lentille; le seul symptôme ne confirme pas la pièce exacte.",
      "checks": [
        "Comparez les caméras avant et arrière dans l'application native.",
        "Vérifiez s'il y a une fissure ou un bruit inhabituel."
      ],
      "actions": [
        "Sauvegardez vos données et photos.",
        "Demandez une inspection et un devis de module caméra."
      ],
      "escalation": "Ne secouez pas ou ne frappez pas l'appareil pour tenter de réparer le mécanisme.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "keyboard_one_key",
      "title": "Une touche ne répond plus",
      "category": "Clavier, souris et boutons",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une touche peut être bloquée, endommagée ou affectée par un réglage; le clavier complet n'est pas nécessairement défectueux.",
      "checks": [
        "Essayez la touche dans plusieurs applications.",
        "Vérifiez si une disposition de clavier ou une fonction d'accessibilité a changé."
      ],
      "actions": [
        "Nettoyez uniquement l'extérieur selon les instructions du fabricant.",
        "Si un clavier externe fonctionne et que la touche intégrée reste inactive, faites examiner le clavier."
      ],
      "escalation": "Ne retirez pas une touche sans procédure adaptée au modèle.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "keyboard_wrong_chars",
      "title": "Le clavier écrit les mauvaises lettres",
      "category": "Clavier, souris et boutons",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une disposition de clavier différente peut produire des caractères inattendus sans panne matérielle.",
      "checks": [
        "Vérifiez la langue et la disposition actives dans le système.",
        "Essayez la saisie dans une autre application."
      ],
      "actions": [
        "Sélectionnez la disposition qui correspond à votre clavier.",
        "Supprimez une disposition non désirée uniquement si vous savez ne pas en avoir besoin."
      ],
      "escalation": "Si une touche reste erronée avec la bonne disposition, testez un clavier externe.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "keyboard_repeating",
      "title": "Une touche se répète toute seule",
      "category": "Clavier, souris et boutons",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une touche coincée, une saleté ou un réglage de répétition peuvent provoquer des caractères répétés.",
      "checks": [
        "Vérifiez si la touche est physiquement bloquée.",
        "Comparez avec un clavier externe ou dans une autre application."
      ],
      "actions": [
        "Nettoyez l'extérieur suivant les instructions du fabricant.",
        "Si la répétition persiste sur le clavier intégré, demandez une inspection."
      ],
      "escalation": "Après un liquide, arrêtez l'appareil et faites-le contrôler avant de le recharger.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "keyboard_all_dead",
      "title": "Clavier intégré entièrement inactif",
      "category": "Clavier, souris et boutons",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Un réglage, un pilote, une connexion ou le clavier lui-même peuvent être en cause.",
      "checks": [
        "Vérifiez si un clavier USB ou Bluetooth fonctionne.",
        "Observez si le clavier intégré fonctionne dans un écran de démarrage, si accessible."
      ],
      "actions": [
        "Redémarrez et vérifiez les mises à jour officielles.",
        "Si le clavier externe fonctionne et que l'interne reste inactif, faites examiner le clavier et sa connexion."
      ],
      "escalation": "Sauvegardez si le problème s'accompagne d'autres pannes.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "touchpad_disabled",
      "title": "Pavé tactile ne répond plus",
      "category": "Clavier, souris et boutons",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "important",
      "assessment": "Le pavé tactile peut être désactivé par un raccourci, un réglage ou un pilote; une panne matérielle est également possible.",
      "checks": [
        "Essayez une souris externe pour naviguer.",
        "Vérifiez les réglages du pavé tactile et les raccourcis propres au modèle."
      ],
      "actions": [
        "Réactivez le pavé tactile s'il est désactivé et installez les mises à jour officielles.",
        "S'il reste inactif, faites contrôler le composant."
      ],
      "escalation": "Si le pavé tactile est bombé ou difficile à cliquer, arrêtez l'appareil : une batterie gonflée est possible.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "touchpad_lifted",
      "title": "Pavé tactile ou clavier bombé",
      "category": "Clavier, souris et boutons",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "stop",
      "assessment": "Une surface bombée ou soulevée peut être poussée par une batterie gonflée; ne la pressez pas.",
      "checks": [
        "Observez si le boîtier se déforme ou s'ouvre.",
        "Vérifiez à distance s'il y a une chaleur ou une odeur anormale."
      ],
      "actions": [
        "Cessez l'utilisation et la charge si cela peut être fait sans danger.",
        "Faites inspecter l'appareil par un professionnel."
      ],
      "escalation": "Ne forcez pas le clic et n'ouvrez pas une batterie potentiellement gonflée.",
      "keywords": "",
      "branches": [],
      "source": "swollen"
    },
    {
      "id": "mouse_pointer_jumps",
      "title": "Curseur saute ou bouge seul",
      "category": "Clavier, souris et boutons",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une surface inadéquate, un capteur sale, des interférences ou le pavé tactile peuvent déplacer le curseur.",
      "checks": [
        "Essayez la souris sur une surface adaptée et vérifiez sa batterie si elle est sans fil.",
        "Déconnectez la souris ou désactivez temporairement le pavé tactile pour comparer."
      ],
      "actions": [
        "Nettoyez l'extérieur du capteur selon le fabricant.",
        "Réassociez ou remplacez la souris si elle est identifiée comme fautive."
      ],
      "escalation": "Si le curseur se déplace seulement sur un appareil géré à distance, vérifiez aussi les accès autorisés.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "keyboard_backlight",
      "title": "Rétroéclairage du clavier ne fonctionne pas",
      "category": "Clavier, souris et boutons",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Le rétroéclairage peut être désactivé, variable selon la lumière ou absent de certaines configurations.",
      "checks": [
        "Vérifiez que le modèle possède bien un clavier rétroéclairé.",
        "Essayez le raccourci ou le réglage d'éclairage prévu par le fabricant."
      ],
      "actions": [
        "Vérifiez les réglages d'économie d'énergie et les mises à jour officielles.",
        "Si le clavier fonctionne mais que l'éclairage ne revient pas, demandez un contrôle."
      ],
      "escalation": "L'absence de rétroéclairage seule n'indique pas une panne de toute la carte mère.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_power_button",
      "title": "Bouton d'alimentation bloqué",
      "category": "Clavier, souris et boutons",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Un bouton bloqué peut empêcher le démarrage ou déclencher des redémarrages; sa cause peut être mécanique.",
      "checks": [
        "Retirez la coque si elle appuie sur le bouton.",
        "Vérifiez visuellement si le bouton est enfoncé ou endommagé."
      ],
      "actions": [
        "Utilisez les options d'accessibilité prévues par le système si l'appareil fonctionne.",
        "Faites réparer le bouton ou son mécanisme si le blocage persiste."
      ],
      "escalation": "Ne versez pas de liquide autour du bouton et ne forcez pas le châssis.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_volume_button",
      "title": "Volume change tout seul",
      "category": "Clavier, souris et boutons",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Une coque, un bouton coincé ou un accessoire peuvent modifier le volume sans que le haut-parleur soit défectueux.",
      "checks": [
        "Retirez la coque et débranchez les accessoires.",
        "Vérifiez si un bouton de volume semble bloqué."
      ],
      "actions": [
        "Redémarrez si le bouton est libre et essayez sans accessoire.",
        "Si le bouton est coincé, demandez une réparation mécanique."
      ],
      "escalation": "N'essayez pas de soulever un bouton avec une lame.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "touchscreen_gloves",
      "title": "Tactile répond mal avec des gants",
      "category": "Clavier, souris et boutons",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Certains écrans tactiles ne répondent pas aux gants ordinaires; cela ne signifie pas qu'ils sont cassés.",
      "checks": [
        "Essayez le tactile avec un doigt sec.",
        "Vérifiez si le fabricant propose un mode adapté aux gants."
      ],
      "actions": [
        "Retirez les gants ou utilisez des gants compatibles avec l'écran.",
        "Si le tactile échoue également avec un doigt, vérifiez le protecteur et les autres zones."
      ],
      "escalation": "Un écran fissuré ou soulevé nécessite un examen distinct.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "biometric_ios",
      "title": "Face ID ou Touch ID ne fonctionne plus",
      "category": "Clavier, souris et boutons",
      "devices": [
        "iphone",
        "ipad"
      ],
      "severity": "normal",
      "assessment": "Le capteur, les réglages ou une réparation antérieure peuvent empêcher la reconnaissance; les composants et la configuration dépendent du modèle.",
      "checks": [
        "Vérifiez les conditions d'utilisation et le message dans les réglages biométriques.",
        "Si l'échec a commencé après une réparation, notez la pièce remplacée."
      ],
      "actions": [
        "Reconfigurez la fonction uniquement depuis les réglages officiels si le système le permet.",
        "Contactez Apple ou le réparateur si un message indique une réparation ou une finalisation nécessaire."
      ],
      "escalation": "Ne demandez pas et ne partagez pas le code de déverrouillage avec DeviceAtlas.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "biometric_android",
      "title": "Empreinte Android refusée après pose d'une protection",
      "category": "Clavier, souris et boutons",
      "devices": [
        "android",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Une protection incompatible, un doigt humide ou une configuration incomplète peuvent gêner la lecture; certains écrans nécessitent une calibration après remplacement.",
      "checks": [
        "Vérifiez si le problème a commencé après la pose de la protection ou une réparation.",
        "Essayez un autre doigt enregistré selon les réglages du fabricant."
      ],
      "actions": [
        "Retirez la protection si elle est prévue pour être retirée et incompatible.",
        "Enregistrez à nouveau une empreinte si le fabricant le recommande; contactez le réparateur après un changement d'écran."
      ],
      "escalation": "N'entrez jamais vos codes personnels dans le rapport de diagnostic.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "stylus_not_pair",
      "title": "Stylet ne répond pas",
      "category": "Clavier, souris et boutons",
      "devices": [
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Le stylet peut être incompatible, déchargé ou ne plus être associé.",
      "checks": [
        "Vérifiez la compatibilité exacte du stylet avec la tablette.",
        "Vérifiez sa charge et l'état de la pointe selon le fabricant."
      ],
      "actions": [
        "Associez le stylet par la procédure officielle du modèle.",
        "Si un autre stylet compatible fonctionne, faites contrôler le premier."
      ],
      "escalation": "Ne forcez pas un connecteur ou une pointe coincée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "pc_very_slow",
      "title": "Ordinateur lent dans toutes les applications",
      "category": "Performance et applications",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "La lenteur peut venir du manque de mémoire, de l'espace disque, d'une tâche active ou d'un stockage défaillant.",
      "checks": [
        "Vérifiez l'utilisation du processeur, de la mémoire et l'espace libre.",
        "Recherchez les alertes de stockage plutôt que de supposer une panne."
      ],
      "actions": [
        "Fermez les applications inutiles et redémarrez.",
        "Sauvegardez puis faites contrôler le disque si des erreurs ou déconnexions apparaissent."
      ],
      "escalation": "Une utilisation élevée ponctuelle ne mesure pas l'usure du processeur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "pc_slow_start",
      "title": "Démarrage de l'ordinateur très lent",
      "category": "Performance et applications",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Les applications de démarrage, les mises à jour ou un stockage lent peuvent allonger le démarrage.",
      "checks": [
        "Vérifiez l'espace libre et les applications qui se lancent au démarrage.",
        "Notez si le ralentissement est récent ou accompagné d'erreurs de disque."
      ],
      "actions": [
        "Désactivez seulement les applications de démarrage que vous connaissez et n'utilisez pas.",
        "Installez les mises à jour officielles et vérifiez les sauvegardes."
      ],
      "escalation": "Si le disque signale une erreur, donnez priorité à la sauvegarde plutôt qu'à l'optimisation.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_slow",
      "title": "Téléphone devenu lent",
      "category": "Performance et applications",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "L'espace libre, des applications lourdes, la température ou une batterie peuvent influencer les performances.",
      "checks": [
        "Vérifiez l'espace libre et si une seule application est lente.",
        "Notez si la lenteur accompagne une surchauffe ou des redémarrages."
      ],
      "actions": [
        "Redémarrez, mettez à jour les applications et libérez de l'espace après sauvegarde.",
        "Si la lenteur touche une seule application, vérifiez son support et sa compatibilité."
      ],
      "escalation": "Ne réinitialisez pas sans avoir sauvegardé et vérifié vos identifiants.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "app_crash",
      "title": "Une application se ferme immédiatement",
      "category": "Performance et applications",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un défaut de l'application, une incompatibilité ou un manque d'espace peuvent provoquer sa fermeture.",
      "checks": [
        "Essayez d'autres applications pour déterminer si le problème est isolé.",
        "Vérifiez l'espace disponible et les mises à jour de l'application."
      ],
      "actions": [
        "Redémarrez et installez les mises à jour officielles.",
        "Si nécessaire, réinstallez l'application après avoir sauvegardé ses données et vérifié votre accès au compte."
      ],
      "escalation": "Une panne isolée n'indique pas automatiquement une défaillance du processeur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "app_freeze_all",
      "title": "Toutes les applications se figent",
      "category": "Performance et applications",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un manque de mémoire, une tâche bloquée, une surchauffe ou un problème de stockage peuvent figer le système.",
      "checks": [
        "Notez si le blocage apparaît sous une charge précise.",
        "Vérifiez les ressources et les alertes disponibles après redémarrage."
      ],
      "actions": [
        "Sauvegardez les données dès que possible.",
        "Fermez les applications non essentielles et faites contrôler le matériel si les blocages persistent."
      ],
      "escalation": "Si une alerte de disque apparaît, évitez les tests intensifs avant la sauvegarde.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "app_not_supported",
      "title": "Application n'est plus compatible",
      "category": "Performance et applications",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une application peut exiger une version du système ou un matériel qui n'est plus pris en charge.",
      "checks": [
        "Lisez les exigences officielles de l'application.",
        "Vérifiez la version du système réellement installée."
      ],
      "actions": [
        "Mettez à jour le système si une version compatible est proposée pour le modèle.",
        "Sinon, consultez l'éditeur pour une version compatible ou une solution de remplacement."
      ],
      "escalation": "Ne téléchargez pas une version modifiée d'une source inconnue pour contourner les exigences.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "memory_high",
      "title": "Mémoire presque entièrement utilisée",
      "category": "Performance et applications",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une forte occupation mémoire peut être normale avec beaucoup d'applications ouvertes; une pression persistante peut causer des ralentissements.",
      "checks": [
        "Vérifiez les applications qui utilisent le plus de mémoire.",
        "Comparez avant et après fermeture des applications non nécessaires."
      ],
      "actions": [
        "Fermez les applications dont vous n'avez pas besoin.",
        "Si la mémoire reste insuffisante pour votre usage, vérifiez si le modèle permet une extension."
      ],
      "escalation": "La mémoire utilisée n'est pas un test de barrettes défectueuses.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "memory_errors",
      "title": "Erreurs mémoire ou écran bleu récurrent",
      "category": "Performance et applications",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Des erreurs mémoire peuvent venir de la RAM, d'un pilote ou d'un autre composant; le message exact compte.",
      "checks": [
        "Notez le code d'erreur et sauvegardez les données.",
        "Consultez les diagnostics mémoire officiels du système ou du fabricant."
      ],
      "actions": [
        "Appliquez les mises à jour officielles et lancez le diagnostic recommandé après sauvegarde.",
        "Si des erreurs matérielles sont confirmées, faites vérifier les barrettes et leur compatibilité."
      ],
      "escalation": "Un test logiciel courant ne détecte pas nécessairement toutes les cellules défectueuses.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "windows_blue_screen",
      "title": "Écran bleu Windows",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "important",
      "assessment": "Un écran bleu peut signaler un pilote, un logiciel ou du matériel; le code affiché aide à choisir les vérifications.",
      "checks": [
        "Notez le code d'arrêt et le moment où il apparaît.",
        "Vérifiez si le problème suit une mise à jour ou un nouveau périphérique."
      ],
      "actions": [
        "Sauvegardez puis installez les mises à jour officielles disponibles.",
        "Consultez le support Microsoft ou le fabricant avec le code exact."
      ],
      "escalation": "Si le PC redémarre sans cesse ou si des erreurs de disque apparaissent, faites diagnostiquer le matériel.",
      "keywords": "bsod écran bleu",
      "branches": [],
      "source": null
    },
    {
      "id": "windows_update_loop",
      "title": "Windows revient toujours sur la mise à jour",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Une mise à jour peut échouer à cause d'espace insuffisant, d'un pilote ou d'une erreur du système.",
      "checks": [
        "Notez le code d'erreur et vérifiez l'espace libre.",
        "Vérifiez si le problème est survenu après une interruption de courant."
      ],
      "actions": [
        "Utilisez les outils de résolution Windows et les consignes Microsoft correspondant au code.",
        "Sauvegardez avant toute réinstallation ou récupération qui pourrait modifier les données."
      ],
      "escalation": "Si l'appareil reste en boucle, demandez de l'aide avant une réinitialisation complète.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "windows_no_boot_device",
      "title": "Message aucun périphérique de démarrage",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Le stockage de démarrage peut être absent, endommagé ou non reconnu; l'ordre de démarrage peut aussi être incorrect.",
      "checks": [
        "Débranchez les clés USB non nécessaires et redémarrez une fois.",
        "Vérifiez si le disque apparaît dans les informations du firmware, sans modifier ses paramètres au hasard."
      ],
      "actions": [
        "Si le disque est absent ou émet des bruits anormaux, privilégiez la récupération des données.",
        "Consultez la procédure de réparation du démarrage officielle pour le système installé."
      ],
      "escalation": "Ne formatez pas et ne réinstallez pas avant d'avoir sécurisé les données.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "windows_update_error",
      "title": "Mise à jour Windows échoue avec un code",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Le code d'erreur, l'espace libre et l'état du service de mise à jour orientent le diagnostic.",
      "checks": [
        "Notez le code et vérifiez l'espace disque.",
        "Redémarrez une fois et vérifiez si d'autres mises à jour sont en attente."
      ],
      "actions": [
        "Utilisez le dépanneur et la documentation Microsoft correspondant au code exact.",
        "Sauvegardez avant toute procédure de réparation avancée."
      ],
      "escalation": "Évitez les scripts trouvés au hasard qui modifient les services ou le registre.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "windows_no_login",
      "title": "Impossible d'ouvrir la session Windows",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Un mot de passe, un profil, une connexion réseau ou une politique de l'organisation peuvent empêcher l'ouverture de session.",
      "checks": [
        "Vérifiez la disposition du clavier et le message affiché.",
        "Vérifiez si le compte est personnel ou géré par une organisation."
      ],
      "actions": [
        "Utilisez les méthodes officielles de récupération du compte.",
        "Pour un appareil géré, contactez l'administrateur."
      ],
      "escalation": "Ne partagez pas votre mot de passe dans DeviceAtlas et ne contournez pas les protections du compte.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "mac_no_boot",
      "title": "Mac bloqué au démarrage",
      "category": "Démarrage et système",
      "devices": [
        "mac_laptop",
        "mac_desktop"
      ],
      "severity": "normal",
      "assessment": "Le démarrage peut échouer à cause du système, du disque ou d'un périphérique; la procédure dépend du modèle Intel ou Apple Silicon.",
      "checks": [
        "Déconnectez les périphériques non essentiels et notez le symbole affiché.",
        "Vérifiez la procédure Apple propre à l'architecture de votre Mac."
      ],
      "actions": [
        "Utilisez les options de récupération Apple adaptées au modèle.",
        "Sauvegardez ou récupérez les données avant toute réinstallation effaçante."
      ],
      "escalation": "Si un disque n'est pas reconnu ou si l'appareil a subi un liquide, demandez une inspection.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "mac_question_folder",
      "title": "Mac affiche un dossier avec point d'interrogation",
      "category": "Démarrage et système",
      "devices": [
        "mac_laptop",
        "mac_desktop"
      ],
      "severity": "important",
      "assessment": "Ce symbole peut indiquer que le disque de démarrage n'est pas disponible ou ne contient pas de système utilisable.",
      "checks": [
        "Notez si le symbole apparaît brièvement ou persiste.",
        "Déconnectez les périphériques de stockage externes non nécessaires."
      ],
      "actions": [
        "Suivez les instructions Apple pour choisir ou réparer le disque de démarrage.",
        "Si le disque n'est pas détecté, envisagez une récupération des données avant toute réinstallation."
      ],
      "escalation": "Une réinstallation ou un effacement peut supprimer des données : vérifiez les sauvegardes d'abord.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "linux_boot_fail",
      "title": "Linux ne démarre plus après mise à jour",
      "category": "Démarrage et système",
      "devices": [
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un noyau, un pilote, le stockage ou le chargeur de démarrage peuvent être en cause.",
      "checks": [
        "Notez le dernier message affiché et la distribution utilisée.",
        "Vérifiez si le menu de démarrage propose un noyau précédent."
      ],
      "actions": [
        "Suivez la documentation de votre distribution pour démarrer une option de récupération.",
        "Sauvegardez les données avant toute réinstallation ou modification de partition."
      ],
      "escalation": "Ne copiez pas de commandes qui effacent ou réécrivent le disque sans comprendre leur effet.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_update_fail",
      "title": "Mise à jour du téléphone échoue",
      "category": "Démarrage et système",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "L'espace libre, la connexion, la charge ou la compatibilité peuvent empêcher une mise à jour.",
      "checks": [
        "Vérifiez l'espace disponible et la connexion réseau.",
        "Notez le message ou le code de l'erreur."
      ],
      "actions": [
        "Sauvegardez puis suivez les étapes officielles de mise à jour du fabricant.",
        "Réessayez avec une alimentation compatible si l'appareil est sec et en bon état."
      ],
      "escalation": "Une restauration d'usine peut effacer les données : vérifiez la sauvegarde avant de l'utiliser.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_locked_account",
      "title": "Téléphone verrouillé après réinitialisation",
      "category": "Démarrage et système",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Les protections d'activation peuvent demander le compte précédemment associé à l'appareil.",
      "checks": [
        "Vérifiez le message et le compte associé si vous le connaissez.",
        "Rassemblez une preuve d'achat si le fabricant la demande."
      ],
      "actions": [
        "Utilisez les procédures officielles de récupération de compte et d'activation.",
        "Contactez le propriétaire précédent ou le fabricant avec les justificatifs appropriés."
      ],
      "escalation": "N'utilisez pas de services promettant de contourner le verrouillage.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_notifications",
      "title": "Notifications n'apparaissent plus",
      "category": "Performance et applications",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Le mode concentration, les permissions ou l'optimisation de batterie peuvent bloquer des notifications.",
      "checks": [
        "Vérifiez les permissions de l'application et les modes concentration ou ne pas déranger.",
        "Comparez avec une autre application."
      ],
      "actions": [
        "Réactivez les notifications souhaitées dans les réglages.",
        "Mettez à jour l'application puis redémarrez si nécessaire."
      ],
      "escalation": "Les noms et réglages exacts varient selon le fabricant et la version du système.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_storage_missing_apps",
      "title": "Applications disparaissent après redémarrage",
      "category": "Performance et applications",
      "devices": [
        "android",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Une carte mémoire instable, un profil utilisateur ou les réglages du lanceur peuvent masquer des applications.",
      "checks": [
        "Vérifiez le profil utilisateur et la liste complète des applications installées.",
        "Si des applications dépendent d'une carte mémoire, vérifiez si elle reste reconnue."
      ],
      "actions": [
        "Redémarrez puis mettez à jour le lanceur ou l'application concernée.",
        "Sauvegardez les données accessibles si la carte se déconnecte."
      ],
      "escalation": "Ne formatez pas la carte avant d'avoir vérifié ses données.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_no_space_camera",
      "title": "Caméra refuse d'enregistrer une vidéo",
      "category": "Performance et applications",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Le manque d'espace, une permission ou un défaut de l'application peut interrompre l'enregistrement.",
      "checks": [
        "Vérifiez l'espace disponible et les permissions de caméra et microphone.",
        "Essayez une courte vidéo dans l'application de caméra du système."
      ],
      "actions": [
        "Libérez de l'espace après avoir vérifié les sauvegardes.",
        "Mettez à jour l'application et le système si une correction est disponible."
      ],
      "escalation": "Si l'enregistrement échoue partout avec un message matériel, demandez une inspection.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "updates_security_end",
      "title": "Appareil ne reçoit plus de mises à jour de sécurité",
      "category": "Performance et applications",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "La fin du support logiciel ne prouve pas que le matériel est cassé, mais peut augmenter l'exposition aux failles non corrigées.",
      "checks": [
        "Identifiez le modèle et la version installée.",
        "Consultez la politique officielle de support du fabricant pour ce modèle et cette région."
      ],
      "actions": [
        "Installez les mises à jour encore disponibles et sauvegardez les données.",
        "Évaluez une migration vers un appareil ou un système encore maintenu si possible."
      ],
      "escalation": "Ne supposez pas une date de fin de support sans source officielle récente.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "update_driver_wrong",
      "title": "Problème après mise à jour d'un pilote",
      "category": "Performance et applications",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Une mise à jour de pilote peut être incompatible ou révéler un autre problème; la chronologie aide sans prouver la cause.",
      "checks": [
        "Notez le périphérique, la version et le moment où le problème a commencé.",
        "Vérifiez le statut du périphérique dans Windows."
      ],
      "actions": [
        "Consultez la procédure Microsoft ou du fabricant pour revenir à une version fiable si elle est proposée.",
        "Créez une sauvegarde avant les modifications majeures."
      ],
      "escalation": "Évitez les utilitaires de pilotes non officiels et les téléchargements inconnus.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_overheating_update",
      "title": "Appareil chaud pendant une mise à jour",
      "category": "Performance et applications",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Une mise à jour peut augmenter temporairement l'activité; un avertissement de température ou une chaleur excessive nécessite de laisser refroidir.",
      "checks": [
        "Vérifiez si le système affiche un avertissement de température.",
        "Retirez l'appareil d'une source de chaleur directe."
      ],
      "actions": [
        "Laissez les tâches se terminer si l'appareil fonctionne normalement.",
        "Si un avertissement apparaît, arrêtez la charge et laissez refroidir naturellement."
      ],
      "escalation": "Si le boîtier gonfle ou qu'une odeur apparaît, cessez l'utilisation et faites inspecter l'appareil.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "mac_storage_other",
      "title": "Stockage système macOS volumineux",
      "category": "Performance et applications",
      "devices": [
        "mac_laptop",
        "mac_desktop"
      ],
      "severity": "normal",
      "assessment": "La catégorie de stockage système peut comprendre plusieurs types de données; sa taille ne signifie pas que tous les fichiers sont supprimables.",
      "checks": [
        "Vérifiez les recommandations de stockage intégrées à macOS.",
        "Assurez-vous qu'une sauvegarde existe."
      ],
      "actions": [
        "Utilisez les outils macOS et supprimez uniquement ce que vous reconnaissez.",
        "Contactez le support si l'espace reste incohérent après redémarrage."
      ],
      "escalation": "N'effacez pas des dossiers système au hasard.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "security_defender_active",
      "title": "Menace active signalée par Microsoft Defender",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "important",
      "assessment": "Une menace marquée active par Defender mérite une action; les détections anciennes ou déjà mises en quarantaine sont distinctes.",
      "checks": [
        "Ouvrez Sécurité Windows et lisez le nom et le statut exact de la menace.",
        "Vérifiez la date et l'action déjà appliquée dans l'historique de protection."
      ],
      "actions": [
        "Lancez le traitement proposé par Defender ou utilisez le bouton de traitement de DeviceAtlas après confirmation.",
        "Actualisez ensuite le rapport et vérifiez chaque résultat dans Sécurité Windows."
      ],
      "escalation": "Le bouton DeviceAtlas concerne toutes les menaces actives connues de Defender; des fichiers peuvent être supprimés ou mis en quarantaine.",
      "keywords": "virus malware trojan menace",
      "branches": [],
      "source": "defender"
    },
    {
      "id": "security_old_quarantined",
      "title": "Ancienne détection déjà en quarantaine",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Une détection historique en quarantaine ne signifie pas automatiquement que la menace est encore active.",
      "checks": [
        "Vérifiez le statut et la date dans l'historique de protection.",
        "Vérifiez si d'autres menaces sont explicitement actives."
      ],
      "actions": [
        "Laissez Defender appliquer l'action recommandée et actualisez son état.",
        "Si un fichier est suspecté à tort, suivez la procédure officielle de faux positif avant toute restauration."
      ],
      "escalation": "Ne restaurez pas une menace simplement pour faire disparaître une notification.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "security_browser_popup",
      "title": "Publicités ou faux avertissements dans le navigateur",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Une notification de site, une extension ou un logiciel indésirable peut afficher des messages trompeurs; cela ne prouve pas automatiquement une infection profonde.",
      "checks": [
        "Notez si le message apparaît dans le navigateur ou comme notification système.",
        "Vérifiez les permissions de notification des sites et les extensions installées."
      ],
      "actions": [
        "Retirez la permission de notification ou l'extension non désirée que vous reconnaissez.",
        "Lancez l'analyse de sécurité officielle de l'appareil si le problème persiste."
      ],
      "escalation": "N'appelez pas un numéro affiché dans une alerte suspecte et ne donnez pas vos mots de passe.",
      "keywords": "pub fenêtres faux virus navigateur",
      "branches": [],
      "source": null
    },
    {
      "id": "security_unknown_extension",
      "title": "Extension de navigateur inconnue",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une extension inconnue peut modifier le navigateur; il faut distinguer une extension installée par votre organisation d'une extension indésirable.",
      "checks": [
        "Vérifiez son nom, son éditeur et les permissions qu'elle demande.",
        "Sur un appareil géré, vérifiez si elle est imposée par l'organisation."
      ],
      "actions": [
        "Désactivez ou supprimez l'extension non désirée si vous êtes autorisé à le faire.",
        "Vérifiez ensuite les réglages de recherche et de notifications."
      ],
      "escalation": "Ne supprimez pas une extension de sécurité imposée par votre organisation sans la consulter.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "security_browser_search",
      "title": "Moteur de recherche changé sans accord",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une extension, une application ou un réglage peut modifier le moteur de recherche.",
      "checks": [
        "Vérifiez les extensions et les paramètres de recherche du navigateur.",
        "Vérifiez si le navigateur est géré par une organisation."
      ],
      "actions": [
        "Rétablissez le moteur souhaité et retirez les extensions indésirables identifiées.",
        "Si le changement revient, analysez l'appareil avec son antivirus officiel."
      ],
      "escalation": "Ne réinitialisez pas tout le navigateur avant d'avoir vérifié vos favoris et données synchronisées.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "security_threat_failed",
      "title": "Defender indique échec de quarantaine ou de suppression",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "important",
      "assessment": "Un échec de traitement signifie que l'action signalée n'a pas abouti; l'état actuel de la menace doit être revérifié.",
      "checks": [
        "Lisez le message exact dans l'historique de protection Windows.",
        "Vérifiez si un redémarrage ou une analyse supplémentaire est demandé."
      ],
      "actions": [
        "Suivez l'action officielle proposée par Sécurité Windows.",
        "Si le problème persiste, demandez de l'aide au support Microsoft ou à un technicien."
      ],
      "escalation": "Ne désactivez pas les protections pour faire disparaître l'alerte.",
      "keywords": "",
      "branches": [],
      "source": "defender"
    },
    {
      "id": "security_defender_off",
      "title": "Defender désactivé ou en mode passif",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Defender peut être en mode passif lorsqu'un autre antivirus protège l'appareil; son état seul ne prouve pas l'absence de protection.",
      "checks": [
        "Vérifiez quel fournisseur antivirus est actif dans Sécurité Windows.",
        "Si l'appareil est géré, vérifiez les politiques de l'organisation."
      ],
      "actions": [
        "Mettez à jour l'antivirus que vous utilisez et vérifiez sa protection active.",
        "Consultez le support si aucun fournisseur ne peut être activé."
      ],
      "escalation": "Ne désinstallez pas un antivirus d'entreprise sans l'accord de l'administrateur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "security_suspect_download",
      "title": "Fichier téléchargé suspect",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Un fichier inattendu ou une alerte de sécurité mérite une vérification; un nom de fichier seul ne prouve pas qu'il est malveillant.",
      "checks": [
        "Vérifiez la source et si le fichier est attendu.",
        "Consultez le résultat de l'outil de sécurité installé, sans ouvrir le fichier."
      ],
      "actions": [
        "Ne lancez pas le fichier suspect.",
        "Suivez l'action de quarantaine ou de suppression proposée par votre antivirus."
      ],
      "escalation": "Ne désactivez pas l'antivirus pour exécuter un fichier non vérifié.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "security_password_compromise",
      "title": "Mot de passe de compte potentiellement compromis",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Une alerte de connexion inhabituelle peut indiquer un accès non autorisé, une erreur ou une tentative bloquée.",
      "checks": [
        "Vérifiez directement les notifications et sessions sur le site officiel du service.",
        "N'utilisez pas les liens ou numéros contenus dans un message suspect."
      ],
      "actions": [
        "Changez le mot de passe depuis le site officiel et activez la vérification en deux étapes si disponible.",
        "Déconnectez les sessions inconnues via les réglages du compte."
      ],
      "escalation": "Si l'appareil semble compromis, vérifiez sa sécurité avant de saisir de nouveaux identifiants.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "security_ransom_note",
      "title": "Fichiers chiffrés avec demande de rançon",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Une demande de rançon peut indiquer un logiciel malveillant; la récupération dépend du chiffrement et des sauvegardes disponibles.",
      "checks": [
        "Notez le message sans ouvrir de fichiers exécutables inconnus.",
        "Évaluez l'état des sauvegardes séparées de l'appareil."
      ],
      "actions": [
        "Déconnectez l'appareil du réseau si cela peut être fait sans danger.",
        "Contactez un spécialiste ou le service informatique avant toute restauration ou manipulation."
      ],
      "escalation": "Ne garantissez pas une récupération et ne supprimez pas les seules copies de données chiffrées.",
      "keywords": "rançongiciel ransomware fichiers chiffrés",
      "branches": [],
      "source": null
    },
    {
      "id": "security_phone_unknown_app",
      "title": "Application inconnue sur téléphone",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Une application inconnue peut avoir été installée par l'utilisateur, le fabricant ou une organisation; son nom seul ne confirme pas un virus.",
      "checks": [
        "Vérifiez l'éditeur, les permissions et la provenance de l'application dans les réglages.",
        "Vérifiez si l'appareil est géré par une organisation."
      ],
      "actions": [
        "Retirez une application non désirée uniquement si vous la reconnaissez et êtes autorisé à le faire.",
        "Utilisez les outils de sécurité officiels du système si des signes suspects persistent."
      ],
      "escalation": "Ne supprimez pas une application système ou de gestion au hasard.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "security_unknown_profile_ios",
      "title": "Profil de gestion inconnu sur iPhone ou iPad",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "iphone",
        "ipad"
      ],
      "severity": "normal",
      "assessment": "Un profil peut être installé par une école, une entreprise ou un service; sa présence seule n'établit pas une infection.",
      "checks": [
        "Consultez les profils et la gestion de l'appareil dans les réglages.",
        "Vérifiez avec l'organisation si le profil lui appartient."
      ],
      "actions": [
        "Supprimez un profil personnel non désiré uniquement si vous comprenez les conséquences et y êtes autorisé.",
        "Contactez l'organisation pour un profil de gestion imposé."
      ],
      "escalation": "La suppression peut retirer des comptes, certificats ou accès professionnels.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "security_false_positive",
      "title": "Fichier légitime signalé comme menace",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un antivirus peut produire un faux positif, mais un fichier utile peut aussi être compromis; l'état ne peut pas être confirmé par son nom.",
      "checks": [
        "Vérifiez la source officielle, la signature de l'éditeur et le nom exact de la détection.",
        "Consultez la procédure officielle de signalement de faux positif de l'antivirus."
      ],
      "actions": [
        "Gardez le fichier en quarantaine pendant la vérification.",
        "Demandez à l'éditeur ou au fournisseur antivirus de confirmer l'analyse."
      ],
      "escalation": "Ne désactivez pas la protection ni ne restaurez automatiquement le fichier.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "security_updates_disabled",
      "title": "Protection ou mises à jour bloquées par une organisation",
      "category": "Sécurité et logiciels indésirables",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une politique d'école ou d'entreprise peut gérer les protections et les mises à jour de l'appareil.",
      "checks": [
        "Vérifiez si le système indique qu'il est géré par une organisation.",
        "Notez le message exact sans publier les informations internes."
      ],
      "actions": [
        "Contactez l'administrateur et transmettez-lui le message.",
        "Suivez sa procédure officielle pour l'appareil géré."
      ],
      "escalation": "Ne cherchez pas à contourner une politique de sécurité de l'organisation.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "hinge_crack",
      "title": "Charnière de portable qui craque ou bloque",
      "category": "Liquide et dommages",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "important",
      "assessment": "Une charnière bloquée peut fissurer le châssis ou endommager le câble d'écran si on force l'ouverture.",
      "checks": [
        "Observez si le contour de l'écran ou la coque s'écarte.",
        "Vérifiez si l'image coupe lors d'un petit mouvement normal, sans forcer."
      ],
      "actions": [
        "Évitez d'ouvrir ou de fermer davantage si la charnière résiste.",
        "Demandez une réparation de charnière et un contrôle du câble d'écran."
      ],
      "escalation": "Ne mettez pas de colle sur la charnière et ne forcez pas le couvercle.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "laptop_frame_crack",
      "title": "Coque de portable fendue près d'une vis",
      "category": "Liquide et dommages",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une fissure près d'une fixation peut s'étendre et déformer l'assemblage; la carte mère n'est pas nécessairement endommagée.",
      "checks": [
        "Vérifiez si la fissure s'agrandit à l'ouverture.",
        "Observez si l'écran ou la charnière se décale."
      ],
      "actions": [
        "Limitez les mouvements du couvercle si la zone bouge.",
        "Faites évaluer le châssis et les points de fixation."
      ],
      "escalation": "Si la fissure expose la batterie ou des composants, arrêtez l'utilisation.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "desktop_psu_dead",
      "title": "PC fixe ne montre aucun signe de démarrage",
      "category": "Batterie et alimentation",
      "devices": [
        "windows_desktop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "La prise, le câble, le bouton, l'alimentation ou la carte peuvent être en cause; aucun composant n'est confirmé par ce seul symptôme.",
      "checks": [
        "Testez une prise avec un autre appareil et vérifiez le câble d'alimentation extérieur.",
        "Débranchez les périphériques non essentiels et observez les voyants."
      ],
      "actions": [
        "Utilisez un câble compatible connu fonctionnel si le fabricant le permet.",
        "Si aucune réaction ne revient, demandez un diagnostic professionnel de l'alimentation et de la carte."
      ],
      "escalation": "N'ouvrez jamais le bloc d'alimentation : il peut conserver des tensions dangereuses.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "desktop_psu_noise",
      "title": "Bruit électrique ou grésillement d'alimentation",
      "category": "Batterie et alimentation",
      "devices": [
        "windows_desktop",
        "linux_desktop"
      ],
      "severity": "important",
      "assessment": "Un bruit de ventilateur, de composant ou d'alimentation doit être localisé sans ouvrir le bloc secteur.",
      "checks": [
        "Notez si le bruit commence dès la mise sous tension ou sous charge.",
        "Vérifiez à distance s'il y a une odeur ou de la fumée."
      ],
      "actions": [
        "Si le bruit est nouveau et inquiétant, éteignez le PC et demandez une inspection.",
        "En cas d'odeur ou de fumée, cessez immédiatement l'utilisation."
      ],
      "escalation": "N'ouvrez pas le bloc d'alimentation pour écouter ou réparer l'intérieur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "desktop_wont_turn_off",
      "title": "Ordinateur ne s'éteint pas normalement",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une application, une mise à jour ou un pilote peut retarder l'arrêt; une interruption forcée peut perdre des données.",
      "checks": [
        "Vérifiez si une mise à jour ou une sauvegarde est en cours.",
        "Notez si le problème a commencé après l'ajout d'un périphérique."
      ],
      "actions": [
        "Fermez les applications et laissez le temps aux tâches de se terminer.",
        "Consultez la procédure d'arrêt forcé officielle seulement si le système reste bloqué."
      ],
      "escalation": "Sauvegardez les travaux ouverts; un arrêt forcé peut entraîner une perte de données.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "pc_reboots_load",
      "title": "PC redémarre sous forte charge",
      "category": "Performance et applications",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une température excessive, une alimentation insuffisante, un pilote ou une instabilité matérielle peuvent provoquer un redémarrage.",
      "checks": [
        "Notez la température et le type de tâche si les mesures sont accessibles.",
        "Vérifiez si une erreur apparaît dans les journaux système."
      ],
      "actions": [
        "Sauvegardez et revenez aux réglages matériels recommandés par le fabricant.",
        "Demandez un diagnostic du refroidissement et de l'alimentation si le problème persiste."
      ],
      "escalation": "N'imposez pas de test de charge prolongé à un appareil qui chauffe ou redémarre déjà.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "pc_random_reboot",
      "title": "Redémarrages aléatoires sans forte charge",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Des mises à jour, des pilotes, l'alimentation ou le matériel peuvent provoquer des redémarrages inattendus.",
      "checks": [
        "Notez les horaires et recherchez les messages d'erreur accessibles.",
        "Vérifiez si le redémarrage suit un événement particulier."
      ],
      "actions": [
        "Sauvegardez les données et appliquez les mises à jour officielles.",
        "Si les redémarrages continuent, faites diagnostiquer le matériel avec les journaux disponibles."
      ],
      "escalation": "Ne concluez pas qu'une pièce précise est défectueuse sans test.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "desktop_gpu_no_display",
      "title": "PC démarre mais aucun écran sur carte graphique",
      "category": "Écran et affichage",
      "devices": [
        "windows_desktop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le moniteur, le câble, la sortie vidéo ou la carte graphique peuvent être en cause.",
      "checks": [
        "Vérifiez l'entrée du moniteur et le câble vidéo.",
        "Essayez une autre sortie disponible sur la carte graphique si elle est compatible."
      ],
      "actions": [
        "Consultez le manuel de l'ordinateur pour choisir la sortie correcte.",
        "Si aucun signal n'apparaît, faites contrôler la carte et l'alimentation."
      ],
      "escalation": "Ne branchez ou ne retirez pas de carte interne sous tension.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "desktop_noise_rattle",
      "title": "Vibration ou cliquetis dans le boîtier",
      "category": "Chaleur et refroidissement",
      "devices": [
        "windows_desktop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un ventilateur, une fixation ou un disque mécanique peuvent produire des vibrations; le bruit ne suffit pas à identifier la pièce.",
      "checks": [
        "Notez si le bruit change sous charge ou apparaît au démarrage.",
        "Vérifiez de l'extérieur si un panneau semble desserré."
      ],
      "actions": [
        "Éteignez l'ordinateur si le bruit est nouveau ou s'accompagne de difficultés.",
        "Faites localiser le bruit sans ouvrir l'alimentation secteur."
      ],
      "escalation": "Si un disque clique et contient des données non sauvegardées, évitez les essais répétés.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "sleep_drain_windows",
      "title": "Portable Windows se décharge pendant la veille",
      "category": "Batterie et alimentation",
      "devices": [
        "windows_laptop"
      ],
      "severity": "normal",
      "assessment": "Le mode de veille, des périphériques ou des tâches de réveil peuvent consommer de l'énergie.",
      "checks": [
        "Vérifiez si l'ordinateur était en veille ou éteint.",
        "Consultez les réglages d'alimentation et l'activité accessible dans Windows."
      ],
      "actions": [
        "Déconnectez les périphériques non essentiels et comparez une autre période de veille.",
        "Installez les mises à jour du fabricant et demandez un diagnostic si la décharge reste importante."
      ],
      "escalation": "Une seule mesure ne suffit pas à attribuer le problème à la batterie.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "sleep_not_wake",
      "title": "Portable ne se réveille pas de veille",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Un pilote, un périphérique ou un état de veille bloqué peut empêcher le réveil.",
      "checks": [
        "Notez si le voyant d'alimentation est actif et si un périphérique externe est connecté.",
        "Essayez le bouton ou la touche de réveil indiqués par le fabricant."
      ],
      "actions": [
        "Redémarrez selon la procédure officielle si le système est bloqué.",
        "Vérifiez les mises à jour officielles du système et des pilotes."
      ],
      "escalation": "Un arrêt forcé peut perdre les travaux non enregistrés.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "external_drive_mac",
      "title": "Disque externe absent du Finder sur Mac",
      "category": "Stockage et données",
      "devices": [
        "mac_laptop",
        "mac_desktop"
      ],
      "severity": "normal",
      "assessment": "Le disque peut être déconnecté, non monté, non compatible ou absent à cause d'un câble ou d'une alimentation.",
      "checks": [
        "Vérifiez le câble et si le disque apparaît dans Utilitaire de disque sans l'effacer.",
        "Essayez un autre port ou câble compatible."
      ],
      "actions": [
        "Si le disque est visible mais non monté, consultez l'aide Apple avant toute action.",
        "Si les données sont importantes et que le disque échoue, demandez une récupération professionnelle."
      ],
      "escalation": "Ne choisissez pas Effacer ou Initialiser avant d'avoir sécurisé les données.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "android_sd_card",
      "title": "Carte microSD ne se lit plus sur Android",
      "category": "Stockage et données",
      "devices": [
        "android",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "La carte, le lecteur ou le format peuvent être en cause; une proposition de formatage ne signifie pas qu'il faut l'accepter.",
      "checks": [
        "Vérifiez si la carte est détectée par le système.",
        "Essayez un lecteur compatible uniquement si la carte ne montre pas de dommage physique."
      ],
      "actions": [
        "Copiez les données si elles restent accessibles.",
        "Si les données sont importantes et la carte illisible, contactez un spécialiste."
      ],
      "escalation": "Ne formatez pas la carte avant d'avoir récupéré les données souhaitées.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "android_usb_transfer",
      "title": "Android charge mais n'apparaît pas pour transférer des fichiers",
      "category": "Charge et connecteurs",
      "devices": [
        "android",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Certains câbles ne transportent que l'alimentation et Android peut nécessiter le choix du mode transfert.",
      "checks": [
        "Essayez un câble prévu pour les données et déverrouillez l'appareil.",
        "Vérifiez la notification USB et l'option de transfert de fichiers si elle est proposée."
      ],
      "actions": [
        "Sélectionnez le transfert de fichiers depuis les réglages de connexion.",
        "Essayez un autre port et installez uniquement les pilotes officiels nécessaires."
      ],
      "escalation": "N'acceptez pas une demande de confiance si vous ne reconnaissez pas l'ordinateur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "iphone_usb_trust",
      "title": "iPhone n'apparaît pas sur l'ordinateur",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "ipad"
      ],
      "severity": "normal",
      "assessment": "Le câble, le port, l'autorisation de confiance ou le logiciel de l'ordinateur peuvent empêcher la connexion.",
      "checks": [
        "Déverrouillez l'appareil et vérifiez la demande de confiance.",
        "Essayez un câble de données compatible et un autre port."
      ],
      "actions": [
        "Suivez la procédure officielle Apple pour connecter l'appareil.",
        "Mettez à jour le logiciel Apple sur l'ordinateur si nécessaire."
      ],
      "escalation": "N'autorisez un ordinateur que si vous lui faites confiance; ne transmettez pas votre code à DeviceAtlas.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "iphone_app_permission",
      "title": "Application iPhone n'accède pas aux photos",
      "category": "Performance et applications",
      "devices": [
        "iphone",
        "ipad"
      ],
      "severity": "normal",
      "assessment": "La permission peut être refusée ou limitée à certaines photos sans que la photothèque soit endommagée.",
      "checks": [
        "Vérifiez l'autorisation Photos de l'application dans les réglages.",
        "Vérifiez si l'accès est limité à une sélection."
      ],
      "actions": [
        "Accordez uniquement l'accès souhaité pour cette application.",
        "Mettez l'application à jour si les permissions sont correctes mais que le problème persiste."
      ],
      "escalation": "N'accordez pas un accès complet si l'application n'en a pas besoin.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "android_permissions",
      "title": "Application Android ne peut pas accéder au microphone",
      "category": "Performance et applications",
      "devices": [
        "android",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "L'autorisation individuelle ou un contrôle de confidentialité global peut désactiver le microphone.",
      "checks": [
        "Vérifiez les permissions de l'application et le contrôle global de microphone.",
        "Testez l'enregistrement dans une application système."
      ],
      "actions": [
        "Autorisez le microphone seulement pour l'application choisie.",
        "Si le micro échoue aussi dans l'application système, utilisez le guide microphone."
      ],
      "escalation": "Les noms des réglages varient selon le fabricant et la version Android.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_no_vibration",
      "title": "Téléphone ne vibre plus",
      "category": "Clavier, souris et boutons",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "Le mode silencieux, les réglages d'haptique ou le moteur de vibration peuvent être en cause.",
      "checks": [
        "Vérifiez les réglages de vibration et les modes concentration ou économie d'énergie.",
        "Comparez les vibrations lors d'un appel et dans les réglages."
      ],
      "actions": [
        "Réactivez les vibrations souhaitées si elles sont désactivées.",
        "Si aucune vibration ne fonctionne sur plusieurs fonctions, faites tester le moteur."
      ],
      "escalation": "Une fonction haptique absente peut aussi dépendre du modèle ou de l'application.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_no_ring",
      "title": "Appel entrant sans sonnerie",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "Le mode silencieux, le volume, le mode concentration ou le routage Bluetooth peuvent masquer la sonnerie.",
      "checks": [
        "Vérifiez le volume de sonnerie et les modes silencieux ou concentration.",
        "Déconnectez le Bluetooth et faites un appel de test."
      ],
      "actions": [
        "Réactivez la sonnerie et sélectionnez une sonnerie connue.",
        "Si la musique et les sonneries restent muettes, utilisez le guide des haut-parleurs."
      ],
      "escalation": "Vérifiez aussi les réglages propres à certains contacts ou applications d'appel.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "earbuds_one_side",
      "title": "Un seul écouteur fonctionne",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "L'équilibre audio, la charge, l'appairage ou un écouteur peuvent être en cause.",
      "checks": [
        "Vérifiez la charge des deux écouteurs et la balance audio du système.",
        "Essayez les écouteurs sur un autre appareil compatible."
      ],
      "actions": [
        "Nettoyez les surfaces accessibles et les contacts selon le fabricant.",
        "Réassociez les écouteurs ou faites contrôler l'écouteur qui reste muet."
      ],
      "escalation": "N'utilisez pas de liquide ou d'objet pointu dans la grille.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "headphones_no_detection",
      "title": "Casque filaire non détecté",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le connecteur, l'adaptateur, la compatibilité ou la sortie audio peuvent empêcher la détection.",
      "checks": [
        "Essayez un autre casque compatible et vérifiez la sortie sélectionnée.",
        "Si un adaptateur est nécessaire, vérifiez qu'il prend en charge l'audio du modèle."
      ],
      "actions": [
        "Branchez un accessoire connu fonctionnel sans forcer.",
        "Si plusieurs accessoires échouent, faites examiner le port."
      ],
      "escalation": "Ne branchez pas un connecteur humide ou endommagé.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "speaker_crackle_water",
      "title": "Haut-parleur grésille après contact avec l'eau",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "important",
      "assessment": "De l'humidité ou des dommages peuvent altérer le son après un contact avec un liquide.",
      "checks": [
        "Vérifiez si l'appareil présente une alerte de liquide ou d'autres symptômes.",
        "N'effectuez pas d'essais à fort volume pour expulser l'eau."
      ],
      "actions": [
        "Débranchez les accessoires et laissez sécher selon le guide du fabricant.",
        "Si le grésillement persiste après séchage, demandez une inspection."
      ],
      "escalation": "Ne rechargez pas l'appareil mouillé et n'utilisez pas de chaleur directe.",
      "keywords": "",
      "branches": [],
      "source": "liquid"
    },
    {
      "id": "webcam_cover",
      "title": "Image de webcam masquée",
      "category": "Son, micro et caméra",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Un cache physique, un raccourci de confidentialité ou une permission peut masquer la webcam.",
      "checks": [
        "Vérifiez l'obturateur physique et le raccourci de confidentialité du modèle.",
        "Testez la caméra dans une application autorisée."
      ],
      "actions": [
        "Ouvrez le cache ou autorisez l'application si vous souhaitez utiliser la caméra.",
        "Si l'image reste noire partout, faites contrôler la webcam."
      ],
      "escalation": "Un voyant allumé indique seulement ce que le fabricant documente pour ce modèle.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "windows_camera_missing",
      "title": "Caméra absente du Gestionnaire de périphériques",
      "category": "Son, micro et caméra",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Un commutateur physique, un pilote ou une panne de connexion peut empêcher la détection.",
      "checks": [
        "Vérifiez le cache ou le commutateur de caméra propre à l'appareil.",
        "Redémarrez et vérifiez les périphériques détectés dans Windows."
      ],
      "actions": [
        "Installez les pilotes officiels du fabricant si disponibles.",
        "Si la caméra reste absente, demandez un contrôle matériel."
      ],
      "escalation": "Ne téléchargez pas de pilote depuis un site non fiable.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "mac_external_display",
      "title": "Mac ne détecte pas un écran externe",
      "category": "Écran et affichage",
      "devices": [
        "mac_laptop",
        "mac_desktop"
      ],
      "severity": "normal",
      "assessment": "La compatibilité du port, du câble et du nombre d'écrans pris en charge dépend du modèle de Mac.",
      "checks": [
        "Vérifiez le nombre d'écrans externes pris en charge par le modèle.",
        "Essayez un câble et une entrée écran compatibles."
      ],
      "actions": [
        "Reconnectez l'écran et vérifiez les réglages d'affichage macOS.",
        "Si un autre écran fonctionne, faites tester le premier écran ou son câble."
      ],
      "escalation": "Un connecteur USB-C de forme identique ne garantit pas les mêmes fonctions vidéo.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "windows_second_monitor",
      "title": "Deuxième écran non détecté sous Windows",
      "category": "Écran et affichage",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Une entrée incorrecte, un câble ou les réglages de projection peuvent empêcher la détection.",
      "checks": [
        "Vérifiez l'entrée et l'alimentation du deuxième écran.",
        "Essayez un autre câble et les options de projection Windows."
      ],
      "actions": [
        "Demandez la détection de l'écran depuis les paramètres d'affichage.",
        "Mettez à jour le pilote graphique officiel si le problème persiste."
      ],
      "escalation": "La capacité d'affichage dépend aussi des ports et de la station d'accueil.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_tv_hdmi",
      "title": "Image HDMI avec coupures intermittentes",
      "category": "Écran et affichage",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Le câble, la résolution, la fréquence ou le port peuvent provoquer des coupures.",
      "checks": [
        "Essayez un câble compatible plus court et une autre entrée.",
        "Comparez avec une résolution et une fréquence prises en charge par les deux appareils."
      ],
      "actions": [
        "Rétablissez les réglages d'affichage recommandés.",
        "Si les coupures persistent sur plusieurs câbles et sources, faites tester l'écran ou le port."
      ],
      "escalation": "Ne forcez pas un connecteur HDMI déformé.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "bluetooth_controller_drift",
      "title": "Manette déplace le curseur ou le personnage sans action",
      "category": "Bluetooth et périphériques",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une dérive peut venir d'une calibration, d'une zone morte ou de l'usure d'un joystick.",
      "checks": [
        "Testez la manette dans les réglages ou l'outil de calibration du fabricant.",
        "Comparez avec un autre jeu ou une autre manette."
      ],
      "actions": [
        "Appliquez la calibration officielle ou ajustez la zone morte si le jeu le permet.",
        "Si la dérive reste présente partout, demandez la réparation du joystick."
      ],
      "escalation": "Un réglage logiciel ne répare pas nécessairement une pièce mécaniquement usée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "bluetooth_mouse_lag",
      "title": "Souris sans fil lente ou saccadée",
      "category": "Bluetooth et périphériques",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "La batterie, les interférences, le récepteur ou la surface peuvent provoquer des mouvements saccadés.",
      "checks": [
        "Remplacez ou rechargez la batterie si le modèle le permet.",
        "Rapprochez le récepteur et essayez une autre surface."
      ],
      "actions": [
        "Réassociez la souris ou essayez un autre port pour son récepteur.",
        "Si la souris reste saccadée sur plusieurs ordinateurs, envisagez son remplacement."
      ],
      "escalation": "Ne démontez pas une batterie intégrée endommagée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "usb_keyboard_phone",
      "title": "Clavier USB non reconnu sur téléphone",
      "category": "Bluetooth et périphériques",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "La prise en charge d'un périphérique USB dépend du modèle, de l'adaptateur et parfois de l'alimentation disponible.",
      "checks": [
        "Vérifiez la compatibilité USB de l'appareil et de l'adaptateur.",
        "Essayez le clavier sur un ordinateur connu fonctionnel."
      ],
      "actions": [
        "Utilisez un adaptateur compatible recommandé par le fabricant.",
        "Vérifiez si un hub alimenté compatible est nécessaire selon la documentation."
      ],
      "escalation": "Ne branchez pas un adaptateur humide, brûlé ou physiquement déformé.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_screen_protector",
      "title": "Film de protection cassé, écran intact",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Si seule la protection amovible est fissurée, l'écran dessous peut être intact; il faut vérifier après retrait sûr.",
      "checks": [
        "Inspectez la protection et l'écran selon les instructions du fabricant de la protection.",
        "Vérifiez si l'image et le tactile fonctionnent partout."
      ],
      "actions": [
        "Remplacez la protection amovible si l'écran dessous est intact.",
        "Si la vitre de l'appareil est aussi fissurée, demandez un devis d'écran."
      ],
      "escalation": "Sur un écran pliable, ne retirez pas un film intégré que le fabricant déconseille d'enlever.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "screen_moisture_inside",
      "title": "Buée visible sous l'écran ou l'objectif",
      "category": "Liquide et dommages",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "important",
      "assessment": "De la condensation sous une surface peut indiquer une exposition à l'humidité et ne prouve pas qu'il suffit d'essuyer l'extérieur.",
      "checks": [
        "Vérifiez s'il y a eu contact avec un liquide ou un changement brusque de température.",
        "Observez si l'appareil présente d'autres symptômes sans le chauffer."
      ],
      "actions": [
        "Débranchez les accessoires et ne chargez pas si l'appareil est humide.",
        "Demandez une inspection si la buée persiste ou si un liquide a pénétré."
      ],
      "escalation": "N'utilisez pas de chaleur directe et ne percez pas l'appareil.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "mobile_back_swollen",
      "title": "Dos de téléphone qui se décolle",
      "category": "Liquide et dommages",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "stop",
      "assessment": "Un dos qui se soulève peut signaler une batterie gonflée ou un adhésif dégradé; il ne faut pas le recoller avant inspection.",
      "checks": [
        "Observez si la séparation augmente ou si le boîtier est déformé.",
        "Vérifiez à distance si l'appareil est chaud ou dégage une odeur."
      ],
      "actions": [
        "Cessez la charge et l'utilisation si un gonflement est suspecté.",
        "Faites inspecter la batterie et le châssis avant toute réparation du dos."
      ],
      "escalation": "Ne pressez pas le dos et ne percez pas l'appareil.",
      "keywords": "",
      "branches": [],
      "source": "swollen"
    },
    {
      "id": "phone_auto_brightness",
      "title": "Luminosité change toute seule",
      "category": "Écran et affichage",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "La luminosité automatique, la température et les modes d'énergie peuvent modifier l'écran.",
      "checks": [
        "Vérifiez les réglages de luminosité automatique et d'économie d'énergie.",
        "Vérifiez si une coque recouvre le capteur de lumière."
      ],
      "actions": [
        "Modifiez temporairement le réglage automatique pour comparer.",
        "Si la luminosité varie sans raison malgré les réglages, consultez le support du fabricant."
      ],
      "escalation": "Une baisse pendant une forte chaleur peut être une mesure de protection du système.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_mic_water",
      "title": "Microphone faible après exposition à l'eau",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "important",
      "assessment": "De l'humidité ou un dommage peut affecter le microphone; le symptôme ne permet pas de confirmer que le composant est détruit.",
      "checks": [
        "Vérifiez si l'appareil est sec et si une alerte de liquide apparaît.",
        "Évitez de rebrancher des accessoires tant qu'il est humide."
      ],
      "actions": [
        "Laissez sécher conformément aux recommandations du fabricant.",
        "Si l'enregistrement reste faible après séchage, faites examiner le microphone."
      ],
      "escalation": "N'insérez rien dans l'ouverture du microphone et ne chauffez pas l'appareil.",
      "keywords": "",
      "branches": [],
      "source": "liquid"
    },
    {
      "id": "battery_charge_after_replacement",
      "title": "Autonomie mauvaise après remplacement de batterie",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Une pièce incompatible, une installation, une calibration ou une consommation logicielle peuvent expliquer le résultat.",
      "checks": [
        "Comparez l'autonomie avant et après la réparation.",
        "Notez les messages de pièce ou de service affichés par le système."
      ],
      "actions": [
        "Contactez le réparateur et faites vérifier la pièce et l'installation.",
        "Consultez la procédure de finalisation officielle si elle existe pour le modèle."
      ],
      "escalation": "Ne concluez pas à une fraude ou à une batterie dangereuse sans vérification.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "power_bank_no_charge",
      "title": "Batterie externe ne recharge pas l'appareil",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "important",
      "assessment": "Le câble, l'état de charge et le protocole de sortie de la batterie externe peuvent empêcher la recharge.",
      "checks": [
        "Vérifiez la charge de la batterie externe et essayez un câble compatible.",
        "Essayez la batterie externe avec un autre appareil compatible."
      ],
      "actions": [
        "Utilisez la sortie et le câble indiqués par le fabricant.",
        "Si la batterie externe ne fonctionne avec aucun appareil, cessez de l'utiliser et remplacez-la si nécessaire."
      ],
      "escalation": "Une batterie externe gonflée ou anormalement chaude ne doit plus être chargée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "wall_adapter_hot",
      "title": "Adaptateur secteur très chaud",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "important",
      "assessment": "Un adaptateur peut chauffer pendant la charge, mais une chaleur excessive, une déformation ou une odeur sont anormales.",
      "checks": [
        "Vérifiez visuellement le boîtier et le câble sans toucher une partie brûlante.",
        "Vérifiez la compatibilité avec l'appareil."
      ],
      "actions": [
        "Débranchez si cela peut être fait sans danger lorsque la chaleur est excessive.",
        "Faites vérifier ou remplacez l'adaptateur endommagé par un modèle compatible."
      ],
      "escalation": "N'ouvrez pas l'adaptateur secteur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_charge_never_finishes",
      "title": "Téléphone reste longtemps à 99 %",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "La charge peut ralentir en fin de cycle ou être limitée par une fonction de protection; un blocage prolongé peut avoir d'autres causes.",
      "checks": [
        "Vérifiez les options de charge optimisée et la température.",
        "Comparez sur plusieurs sessions avec un chargeur compatible."
      ],
      "actions": [
        "Laissez la charge suivre les réglages du fabricant si l'appareil reste à température normale.",
        "Si le problème se produit avec plusieurs chargeurs et une autonomie faible, faites contrôler la batterie."
      ],
      "escalation": "Ne tentez pas de forcer un chargeur ou de modifier la batterie.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "power_laptop_indicator",
      "title": "Voyant de charge allumé mais ordinateur ne démarre pas",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "Un voyant allumé prouve seulement qu'un indicateur reçoit de l'énergie; il ne confirme pas que le système démarre.",
      "checks": [
        "Débranchez les accessoires non essentiels.",
        "Essayez la procédure de redémarrage forcé officielle et un écran externe compatible."
      ],
      "actions": [
        "Si l'appareil répond mais que l'écran reste noir, suivez le guide d'écran noir.",
        "Si rien ne démarre, faites contrôler l'alimentation interne et la carte."
      ],
      "escalation": "N'ouvrez pas un appareil dont la batterie semble gonflée ou endommagée.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_restart_button_loop",
      "title": "Téléphone redémarre lorsque le bouton est touché",
      "category": "Démarrage et système",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "Un bouton d'alimentation coincé ou une coque trop serrée peuvent déclencher des redémarrages.",
      "checks": [
        "Retirez la coque et vérifiez si le bouton revient librement.",
        "Notez si le redémarrage se produit sans toucher au bouton."
      ],
      "actions": [
        "Utilisez l'appareil sans la coque si le problème disparaît.",
        "Si le bouton reste coincé, demandez une réparation."
      ],
      "escalation": "Ne versez pas de produit dans le bouton et ne forcez pas la coque.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "app_permission_camera_phone",
      "title": "Caméra fonctionne mais pas dans une application mobile",
      "category": "Son, micro et caméra",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Une autorisation ou un réglage de l'application peut bloquer la caméra alors que le module fonctionne.",
      "checks": [
        "Testez l'application caméra du système.",
        "Vérifiez la permission de caméra de l'application concernée."
      ],
      "actions": [
        "Autorisez la caméra uniquement pour l'application choisie.",
        "Mettez à jour ou réinstallez l'application après avoir sauvegardé ses données."
      ],
      "escalation": "Une application dont vous ne faites pas confiance ne doit pas recevoir d'accès inutile.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "windows_login_loop",
      "title": "Windows revient toujours à l'écran de connexion",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Un profil utilisateur, une mise à jour ou un défaut logiciel peut empêcher l'ouverture d'une session.",
      "checks": [
        "Notez si un message d'erreur apparaît après la saisie.",
        "Vérifiez la disposition du clavier et si le compte est géré."
      ],
      "actions": [
        "Utilisez les options de récupération officielles non destructives proposées par Windows.",
        "Pour un compte d'entreprise ou d'école, contactez l'administrateur."
      ],
      "escalation": "Ne transmettez pas votre mot de passe et sauvegardez avant une réinitialisation.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "mac_wifi_bluetooth_together",
      "title": "Wi-Fi et Bluetooth indisponibles en même temps sur Mac",
      "category": "Wi-Fi et réseau",
      "devices": [
        "mac_laptop",
        "mac_desktop"
      ],
      "severity": "normal",
      "assessment": "Un réglage, une mise à jour ou un composant commun peuvent affecter les deux fonctions; ce symptôme ne confirme pas la pièce fautive.",
      "checks": [
        "Vérifiez les deux fonctions dans les réglages macOS.",
        "Redémarrez et notez les messages exacts."
      ],
      "actions": [
        "Installez les mises à jour macOS proposées et lancez le diagnostic Apple adapté.",
        "Si les deux fonctions restent absentes, faites examiner l'appareil."
      ],
      "escalation": "Sur un appareil géré, consultez l'administrateur avant de modifier des profils réseau.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "windows_audio_hdmi",
      "title": "Son envoyé au moniteur HDMI",
      "category": "Son, micro et caméra",
      "devices": [
        "windows_laptop",
        "windows_desktop"
      ],
      "severity": "normal",
      "assessment": "Windows peut choisir le moniteur comme sortie audio même s'il n'a pas de haut-parleurs actifs.",
      "checks": [
        "Ouvrez les paramètres de sortie audio Windows.",
        "Vérifiez si le moniteur HDMI est sélectionné."
      ],
      "actions": [
        "Sélectionnez les haut-parleurs ou le casque souhaités.",
        "Vérifiez le volume de l'application et de la sortie choisie."
      ],
      "escalation": "Si aucune sortie n'apparaît, vérifiez le pilote officiel et le matériel.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "wifi_router_all_offline",
      "title": "Tous les appareils perdent Internet",
      "category": "Wi-Fi et réseau",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Si plusieurs appareils sont touchés, le routeur ou la connexion Internet est une cause possible; un PC individuel n'est pas forcément défectueux.",
      "checks": [
        "Comparez plusieurs appareils sur le même réseau.",
        "Vérifiez les voyants et messages du routeur sans réinitialiser ses paramètres."
      ],
      "actions": [
        "Redémarrez le routeur selon les instructions du fournisseur si vous en êtes responsable.",
        "Contactez le fournisseur si la connexion ne revient pas."
      ],
      "escalation": "Une réinitialisation d'usine peut effacer les paramètres du réseau : ne la faites pas sans les informations nécessaires.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "battery_capacity_increases",
      "title": "Capacité de batterie augmente soudainement",
      "category": "Batterie et alimentation",
      "devices": [
        "iphone",
        "android",
        "ipad",
        "android_tablet",
        "windows_laptop",
        "mac_laptop",
        "linux_laptop"
      ],
      "severity": "normal",
      "assessment": "La valeur déclarée peut varier après recalibrage ou remplacement; une hausse ne prouve pas que la batterie s'est physiquement régénérée.",
      "checks": [
        "Comparez les sources et l'unité des mesures.",
        "Vérifiez si la batterie a été remplacée ou si le système a été mis à jour."
      ],
      "actions": [
        "Poursuivez les relevés pour vérifier la tendance.",
        "Si les mesures sont incohérentes ou l'autonomie faible, demandez un test de batterie."
      ],
      "escalation": "Une projection basée sur des relevés incompatibles doit rester indisponible.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "memory_upgrade_no_boot",
      "title": "PC ne démarre plus après ajout de RAM",
      "category": "Démarrage et système",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une mémoire incompatible ou une installation incorrecte peut empêcher le démarrage; d'autres causes sont possibles.",
      "checks": [
        "Notez si le problème a commencé immédiatement après l'ajout.",
        "Vérifiez la référence et la compatibilité indiquées par le fabricant."
      ],
      "actions": [
        "Si vous ne maîtrisez pas l'intervention interne, demandez au technicien de vérifier la mémoire.",
        "Consultez le manuel du modèle avant toute modification."
      ],
      "escalation": "Éteignez et débranchez avant toute intervention autorisée; n'ouvrez pas le bloc secteur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "hardware_missing_sensor",
      "title": "Température ou capteur absent du rapport",
      "category": "Performance et applications",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Certains capteurs ne sont pas exposés par le système ou les autorisations disponibles; l'absence de lecture n'est pas une bonne température.",
      "checks": [
        "Comparez avec l'outil officiel du fabricant.",
        "Vérifiez si le modèle expose ce capteur au système."
      ],
      "actions": [
        "Utilisez les mesures réellement disponibles et observez les symptômes de surchauffe.",
        "Demandez un diagnostic si l'appareil s'éteint ou devient anormalement chaud."
      ],
      "escalation": "Ne contournez pas les protections ou n'installez pas de pilote inconnu pour obtenir une valeur.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_moisture_false_alarm",
      "title": "Alerte d'humidité répétée avec câbles secs",
      "category": "Charge et connecteurs",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "important",
      "assessment": "Une alerte persistante peut venir du câble, du port ou d'un défaut de détection; l'humidité doit être exclue avant toute charge.",
      "checks": [
        "Essayez uniquement après séchage complet avec un autre câble sec compatible.",
        "Vérifiez si l'alerte apparaît avec plusieurs accessoires."
      ],
      "actions": [
        "Suivez les instructions officielles du fabricant pour une alerte persistante.",
        "Faites inspecter le port si l'alerte continue."
      ],
      "escalation": "Ne désactivez pas l'alerte ni ne forcez la connexion dans un port suspect.",
      "keywords": "",
      "branches": [],
      "source": "liquid"
    },
    {
      "id": "tablet_unresponsive_touch",
      "title": "Tablette répond au bouton mais pas au tactile",
      "category": "Écran et affichage",
      "devices": [
        "ipad",
        "android_tablet"
      ],
      "severity": "normal",
      "assessment": "Un blocage logiciel, une protection ou le digitiseur peuvent empêcher le tactile.",
      "checks": [
        "Vérifiez si l'image change et si le bouton d'alimentation répond.",
        "Retirez une protection amovible si cela est sûr et recommandé."
      ],
      "actions": [
        "Utilisez le redémarrage forcé officiel du modèle.",
        "Si le tactile reste inactif sur toute la surface, demandez un contrôle de l'écran."
      ],
      "escalation": "Une restauration d'usine peut effacer les données et n'est pas un premier test.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "phone_unknown_restart",
      "title": "Téléphone redémarre après installation d'une application",
      "category": "Performance et applications",
      "devices": [
        "iphone",
        "android"
      ],
      "severity": "normal",
      "assessment": "Une application peut contribuer au problème, mais la chronologie ne prouve pas qu'elle est la seule cause.",
      "checks": [
        "Notez si le redémarrage a commencé après l'installation.",
        "Vérifiez si le système propose un mode de diagnostic officiel."
      ],
      "actions": [
        "Désinstallez l'application récemment ajoutée si vous la reconnaissez et avez sauvegardé ses données.",
        "Si les redémarrages persistent, consultez le support du fabricant."
      ],
      "escalation": "Évitez les réinitialisations sans sauvegarde ni accès au compte associé.",
      "keywords": "",
      "branches": [],
      "source": null
    },
    {
      "id": "pc_update_time_wrong",
      "title": "Sites sécurisés refusés à cause de la date",
      "category": "Wi-Fi et réseau",
      "devices": [
        "windows_laptop",
        "windows_desktop",
        "mac_laptop",
        "mac_desktop",
        "linux_laptop",
        "linux_desktop"
      ],
      "severity": "normal",
      "assessment": "Une date ou heure incorrecte peut empêcher la validation de certains certificats et connexions.",
      "checks": [
        "Vérifiez la date, l'heure et le fuseau horaire du système.",
        "Comparez avec une source fiable."
      ],
      "actions": [
        "Activez la synchronisation automatique ou corrigez l'heure.",
        "Si l'heure se réinitialise à chaque arrêt, faites vérifier l'horloge matérielle."
      ],
      "escalation": "Ne contournez pas les avertissements de certificat pour accéder à un site sensible.",
      "keywords": "",
      "branches": [],
      "source": null
    }
  ]
};
