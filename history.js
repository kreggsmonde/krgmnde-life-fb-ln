// Historique des épisodes & Registre des sujets
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "L'Art de s'Écouter dans le Couple",
    "date": "2026-10-24T17:41:48.599892",
    "duration_sec": 125.22,
    "duration_min": 2.09,
    "video_file": "podcast_ep1_20261024_173955.mp4",
    "thumbnail_file": "thumb_ep1_20261024_173955.jpg",
    "platform": "Local"
  },
  {
    "episode": 2,
    "topic": "L'Équilibre Délicat : Donner Sans s'Épuiser en Amour",
    "date": "2026-10-24T17:56:08.966966",
    "duration_sec": 240.31,
    "duration_min": 4.01,
    "video_file": "podcast_ep2_20261024_174805.mp4",
    "thumbnail_file": "thumb_ep2_20261024_174805.jpg",
    "platform": "Local"
  },
  {
    "episode": 3,
    "topic": "L'Art de s'Écouter dans le Couple",
    "date": "2026-10-24T19:28:11.300109",
    "duration_sec": 125.22,
    "duration_min": 2.09,
    "video_file": "podcast_ep3_20261024_192455.mp4",
    "thumbnail_file": "thumb_ep3_20261024_192455.jpg",
    "platform": "Local"
  },
  {
    "episode": 3,
    "topic": "La Tendresse : Le Ciment Invisible de nos Liens",
    "date": "2026-10-24T15:01:07.574322",
    "duration_sec": 1228.14,
    "duration_min": 20.47,
    "video_file": "podcast_ep3_20261024_144949.mp4",
    "thumbnail_file": "thumb_ep3_20261024_144949.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Naviguer les Zones d'Ombre : La Confrontation Bienveillante",
    "date": "2026-10-25T07:27:14.889543",
    "duration_sec": 1312.36,
    "duration_min": 21.87,
    "video_file": "podcast_ep4_20261025_070816.mp4",
    "thumbnail_file": "thumb_ep4_20261025_070816.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "L'Art d'Aimer en Toute Sécurité : Construire un Attachement Serein",
    "date": "2026-10-26T07:34:08.022015",
    "duration_sec": 1289.22,
    "duration_min": 21.49,
    "video_file": "podcast_ep5_20261026_071517.mp4",
    "thumbnail_file": "thumb_ep5_20261026_071517.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "L'Art de Dire 'Je T'aime' Sans le Dire : La Communication Non Verbale en Amour",
    "date": "2026-10-27T07:24:31.274667",
    "duration_sec": 1346.91,
    "duration_min": 22.45,
    "video_file": "podcast_ep6_20261027_070525.mp4",
    "thumbnail_file": "thumb_ep6_20261027_070525.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "L'Art de Cultiver la Confiance : Le Terreau de l'Amour Durable",
    "date": "2026-10-28T08:02:55.968433",
    "duration_sec": 1250.05,
    "duration_min": 20.83,
    "video_file": "podcast_ep7_20261028_074514.mp4",
    "thumbnail_file": "thumb_ep7_20261028_074514.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "L'Art de Cultiver la Joie Partagée : Le Bonheur à Deux",
    "date": "2026-10-29T08:04:38.094544",
    "duration_sec": 1213.57,
    "duration_min": 20.23,
    "video_file": "podcast_ep8_20261029_075134.mp4",
    "thumbnail_file": "thumb_ep8_20261029_075134.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "L'Art d'Évoluer Ensemble : Quand Nos Chemins Divergent",
    "date": "2026-10-30T08:14:58.286367",
    "duration_sec": 1327.52,
    "duration_min": 22.13,
    "video_file": "podcast_ep9_20261030_075501.mp4",
    "thumbnail_file": "thumb_ep9_20261030_075501.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "L'Art de se Retrouver : Réinventer l'Amour Après la Routine",
    "date": "2026-10-31T08:02:56.812014",
    "duration_sec": 1256.48,
    "duration_min": 20.94,
    "video_file": "podcast_ep10_20261031_074717.mp4",
    "thumbnail_file": "thumb_ep10_20261031_074717.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "L'Art de la Vulnérabilité : Oser Montrer ses Blessures pour Mieux S'aimer",
    "date": "2026-11-01T08:42:52.712976",
    "duration_sec": 1248.54,
    "duration_min": 20.81,
    "video_file": "podcast_ep11_20261101_082738.mp4",
    "thumbnail_file": "thumb_ep11_20261101_082738.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "L'Art de Cultiver la Gratitude : Le Secret d'un Amour Qui Dure",
    "date": "2026-11-02T08:58:20.209352",
    "duration_sec": 1250.34,
    "duration_min": 20.84,
    "video_file": "podcast_ep12_20261102_083940.mp4",
    "thumbnail_file": "thumb_ep12_20261102_083940.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "L’Art de Reconnaître ses Déclencheurs : Quand l’Amour Réagit à la Place de l’Âme",
    "date": "2026-11-03T09:11:57.810338",
    "duration_sec": 1280.08,
    "duration_min": 21.33,
    "video_file": "podcast_ep13_20261103_085205.mp4",
    "thumbnail_file": "thumb_ep13_20261103_085205.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "L'Art de Négocier ses Besoins : Demander avec douceur, poser des limites avec amour",
    "date": "2026-11-04T08:41:07.866201",
    "duration_sec": 1315.04,
    "duration_min": 21.92,
    "video_file": "podcast_ep14_20261104_082105.mp4",
    "thumbnail_file": "thumb_ep14_20261104_082105.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "L’Art de Réparer Après une Blague qui blesse : Guérir sans s’excuser à l’infini",
    "date": "2026-11-05T09:06:55.889085",
    "duration_sec": 1344.76,
    "duration_min": 22.41,
    "video_file": "podcast_ep15_20261105_084633.mp4",
    "thumbnail_file": "thumb_ep15_20261105_084633.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "L’Art de Reconnaître l’Insécurité : Quand le Corps Annonce la Rupture",
    "date": "2026-11-06T09:09:20.577611",
    "duration_sec": 1297.43,
    "duration_min": 21.62,
    "video_file": "podcast_ep16_20261106_084722.mp4",
    "thumbnail_file": "thumb_ep16_20261106_084722.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "L’Art de Changer de Conversation : Transformer un Conflit en Connexion",
    "date": "2026-11-07T08:24:07.631631",
    "duration_sec": 1273.26,
    "duration_min": 21.22,
    "video_file": "podcast_ep17_20261107_080351.mp4",
    "thumbnail_file": "thumb_ep17_20261107_080351.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "L’Art de Retrouver son Cap : Quand l’Amour Devient Flou (et Comment Revenir à soi)",
    "date": "2026-11-08T08:38:22.994943",
    "duration_sec": 1313.17,
    "duration_min": 21.89,
    "video_file": "podcast_ep18_20261108_082220.mp4",
    "thumbnail_file": "thumb_ep18_20261108_082220.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "L’Art de Redessiner les Règles du Couple : Co-créer un « Nous » Qui Protège",
    "date": "2026-11-09T09:14:33.467254",
    "duration_sec": 1326.32,
    "duration_min": 22.11,
    "video_file": "podcast_ep19_20261109_085334.mp4",
    "thumbnail_file": "thumb_ep19_20261109_085334.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "L’Art de Demander le Bon Réconfort : Quand l’Amour Réussit à Nous Apaiser",
    "date": "2026-11-10T09:12:56.916542",
    "duration_sec": 1397.46,
    "duration_min": 23.29,
    "video_file": "podcast_ep20_20261110_085935.mp4",
    "thumbnail_file": "thumb_ep20_20261110_085935.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "L’Art de Dire Non avec Tendresse : Protéger le Lien sans Se Renier",
    "date": "2026-11-11T08:54:25.005613",
    "duration_sec": 1402.67,
    "duration_min": 23.38,
    "video_file": "podcast_ep21_20261111_084005.mp4",
    "thumbnail_file": "thumb_ep21_20261111_084005.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "L’Art de Rester Calme Quand Ça Dérape : Apaiser le Conflit au Cœur du Couple",
    "date": "2026-11-12T09:21:56.670131",
    "duration_sec": 1346.12,
    "duration_min": 22.44,
    "video_file": "podcast_ep22_20261112_090040.mp4",
    "thumbnail_file": "thumb_ep22_20261112_090040.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "L’Art de Reconnaître Quand on s’Éloigne : Ralentir, Revenir, Se Retrouver",
    "date": "2026-11-13T09:09:14.302422",
    "duration_sec": 1316.05,
    "duration_min": 21.93,
    "video_file": "podcast_ep23_20261113_085538.mp4",
    "thumbnail_file": "thumb_ep23_20261113_085538.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "L’Art de Créer des Rituals de Proximité : Retrouver l’Autre au Quotidien",
    "date": "2026-11-14T08:37:52.570546",
    "duration_sec": 1331.17,
    "duration_min": 22.19,
    "video_file": "podcast_ep24_20261114_082108.mp4",
    "thumbnail_file": "thumb_ep24_20261114_082108.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "L’Art de Retrouver sa Sécurité Relationnelle : Apaiser l’Anxiété d’Amour",
    "date": "2026-11-15T08:56:12.567537",
    "duration_sec": 1312.16,
    "duration_min": 21.87,
    "video_file": "podcast_ep25_20261115_083952.mp4",
    "thumbnail_file": "thumb_ep25_20261115_083952.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "L’Art de Reconnaître l’Amour en Train de S’Éteindre : Prévenir la Distanciation",
    "date": "2026-11-16T09:09:23.100689",
    "duration_sec": 1403.96,
    "duration_min": 23.4,
    "video_file": "podcast_ep26_20261116_084850.mp4",
    "thumbnail_file": "thumb_ep26_20261116_084850.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "L’Art de Demander à Être Choisi : Réclamer la Proximité Sans Attendre la Fuite",
    "date": "2026-11-17T10:08:01.778493",
    "duration_sec": 1295.99,
    "duration_min": 21.6,
    "video_file": "podcast_ep27_20261117_095516.mp4",
    "thumbnail_file": "thumb_ep27_20261117_095516.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "L’Art de Remettre du Doux : Quand le Couple se Parle… avec Blessure",
    "date": "2026-11-18T09:48:28.015646",
    "duration_sec": 1332.76,
    "duration_min": 22.21,
    "video_file": "podcast_ep28_20261118_093019.mp4",
    "thumbnail_file": "thumb_ep28_20261118_093019.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "L’Art de Tenir sa Promesse Affectueuse : Restaurer la Sécurité Quand on Dit « Je Serai Là »",
    "date": "2026-11-19T10:02:04.029986",
    "duration_sec": 1338.68,
    "duration_min": 22.31,
    "video_file": "podcast_ep29_20261119_094119.mp4",
    "thumbnail_file": "thumb_ep29_20261119_094119.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "L’Art de Dire la Vérité Sans Déclencher : Clarifier pour Rester Aimant",
    "date": "2026-11-20T09:45:09.522445",
    "duration_sec": 1349.1,
    "duration_min": 22.48,
    "video_file": "podcast_ep30_20261120_092857.mp4",
    "thumbnail_file": "thumb_ep30_20261120_092857.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "L’Art de Sortir du Cycle : Quand l’On Se Met à Tourner en Rond en Amour",
    "date": "2026-11-21T09:13:11.352564",
    "duration_sec": 1313.0,
    "duration_min": 21.88,
    "video_file": "podcast_ep31_20261121_085929.mp4",
    "thumbnail_file": "thumb_ep31_20261121_085929.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "L’Art de Revenir Après l’Absence : Retrouver l’Autre sans Rejouer le Passé",
    "date": "2026-11-22T09:19:36.176702",
    "duration_sec": 1399.79,
    "duration_min": 23.33,
    "video_file": "podcast_ep32_20261122_090643.mp4",
    "thumbnail_file": "thumb_ep32_20261122_090643.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "L’Art de Rendre les Silences Parlants : Apaiser l’Abandon Relationnel",
    "date": "2026-11-23T10:22:27.694258",
    "duration_sec": 1382.87,
    "duration_min": 23.05,
    "video_file": "podcast_ep33_20261123_100040.mp4",
    "thumbnail_file": "thumb_ep33_20261123_100040.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "L’Art de Demander la Proximité au Bon Moment : Quand l’Instinct Sait, mais le Cœur Hésite",
    "date": "2026-11-24T12:08:58.798198",
    "duration_sec": 1299.73,
    "duration_min": 21.66,
    "video_file": "podcast_ep34_20261124_115214.mp4",
    "thumbnail_file": "thumb_ep34_20261124_115214.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "L’Art de Demander une Réparation : Réduire la Distance Après un Malentendu",
    "date": "2026-11-25T11:02:50.427169",
    "duration_sec": 1314.08,
    "duration_min": 21.9,
    "video_file": "podcast_ep35_20261125_104325.mp4",
    "thumbnail_file": "thumb_ep35_20261125_104325.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "L’Art de Revenir au « Nous » : Quand la Proximité Fait Peur",
    "date": "2026-11-26T10:27:19.505120",
    "duration_sec": 1304.48,
    "duration_min": 21.74,
    "video_file": "podcast_ep36_20261126_101414.mp4",
    "thumbnail_file": "thumb_ep36_20261126_101414.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "L’Art de Poser la Distance Juste : Quand la Sécurité Passe par l’Espace",
    "date": "2026-11-27T10:36:26.833259",
    "duration_sec": 1323.76,
    "duration_min": 22.06,
    "video_file": "podcast_ep37_20261127_102052.mp4",
    "thumbnail_file": "thumb_ep37_20261127_102052.jpg",
    "platform": "Local"
  },
  {
    "episode": 38,
    "topic": "L’Art de Ré-accorder le Tendre : Quand le Désir S’Eloigne (sans Se Détacher)",
    "date": "2026-11-28T09:59:30.697598",
    "duration_sec": 1324.31,
    "duration_min": 22.07,
    "video_file": "podcast_ep38_20261128_093859.mp4",
    "thumbnail_file": "thumb_ep38_20261128_093859.jpg",
    "platform": "Local"
  },
  {
    "episode": 39,
    "topic": "L’Art de Régler les Conflits Sans Gagner : Construire une Paix Durable en Couple",
    "date": "2026-11-29T09:55:25.503967",
    "duration_sec": 1292.65,
    "duration_min": 21.54,
    "video_file": "podcast_ep39_20261129_094006.mp4",
    "thumbnail_file": "thumb_ep39_20261129_094006.jpg",
    "platform": "Local"
  },
  {
    "episode": 40,
    "topic": "L’Art de Ralentir la Tension : Quand le Stress Prend le Contrôle du Couple",
    "date": "2026-11-30T11:08:59.958122",
    "duration_sec": 1249.81,
    "duration_min": 20.83,
    "video_file": "podcast_ep40_20261130_105011.mp4",
    "thumbnail_file": "thumb_ep40_20261130_105011.jpg",
    "platform": "Local"
  },
  {
    "episode": 41,
    "topic": "L’Art de Négocier le Temps : Quand l’Amour a des Rythmes Différents",
    "date": "2026-12-01T18:46:09.330596",
    "duration_sec": 1289.1,
    "duration_min": 21.48,
    "video_file": "podcast_ep41_20261201_182559.mp4",
    "thumbnail_file": "thumb_ep41_20261201_182559.jpg",
    "platform": "Local"
  },
  {
    "episode": 42,
    "topic": "L’Art de Réapaiser Après une Déception : Transformer la Blessure en Demande d’Amour",
    "date": "2026-12-02T23:56:55.405659",
    "duration_sec": 1323.23,
    "duration_min": 22.05,
    "video_file": "podcast_ep42_20261202_233643.mp4",
    "thumbnail_file": "thumb_ep42_20261202_233643.jpg",
    "platform": "Local"
  },
  {
    "episode": 43,
    "topic": "L’Art de Sortir de la Rancune : Transformer la Blessure en Exigence d’Amour",
    "date": "2026-12-04T03:03:31.253661",
    "duration_sec": 1312.04,
    "duration_min": 21.87,
    "video_file": "podcast_ep43_20261204_024343.mp4",
    "thumbnail_file": "thumb_ep43_20261204_024343.jpg",
    "platform": "Local"
  },
  {
    "episode": 44,
    "topic": "L’Art de Demander sans Se Manier : Quand l’Amour Devient Claquant ou Silencieux",
    "date": "2026-12-05T10:15:02.872855",
    "duration_sec": 1319.72,
    "duration_min": 22.0,
    "video_file": "podcast_ep44_20261205_095859.mp4",
    "thumbnail_file": "thumb_ep44_20261205_095859.jpg",
    "platform": "Local"
  },
  {
    "episode": 45,
    "topic": "L’Art de Reconnaître le Besoin Derrière la Colère : Revenir au Cœur sans S’écraser",
    "date": "2026-12-06T09:58:15.877968",
    "duration_sec": 1283.19,
    "duration_min": 21.39,
    "video_file": "podcast_ep45_20261206_094151.mp4",
    "thumbnail_file": "thumb_ep45_20261206_094151.jpg",
    "platform": "Local"
  },
  {
    "episode": 46,
    "topic": "L’Art de Demander l’Affection qui Manque : Recevoir, sans Exiger",
    "date": "2026-12-07T11:07:35.265130",
    "duration_sec": 1312.55,
    "duration_min": 21.88,
    "video_file": "podcast_ep46_20261207_104744.mp4",
    "thumbnail_file": "thumb_ep46_20261207_104744.jpg",
    "platform": "Local"
  },
  {
    "episode": 47,
    "topic": "L’Art de Retrouver la Joie du Lien : Reconstruire la Tendresse Quand l’Ordinaire S’Installe",
    "date": "2026-12-08T12:55:59.966017",
    "duration_sec": 1304.82,
    "duration_min": 21.75,
    "video_file": "podcast_ep47_20261208_123752.mp4",
    "thumbnail_file": "thumb_ep47_20261208_123752.jpg",
    "platform": "Local"
  },
  {
    "episode": 48,
    "topic": "L’Art de Retrouver sa Boussole Intérieure : Quand l’Amour Devient Trop (et Comment Revenir à ce qui Vous Vient)",
    "date": "2026-12-09T14:18:27.753966",
    "duration_sec": 1335.97,
    "duration_min": 22.27,
    "video_file": "podcast_ep48_20261209_135757.mp4",
    "thumbnail_file": "thumb_ep48_20261209_135757.jpg",
    "platform": "Local"
  },
  {
    "episode": 49,
    "topic": "L’Art de Parler d’Amour quand on a peur : Transformer l’appréhension en proximité",
    "date": "2026-12-10T16:32:08.237838",
    "duration_sec": 1275.56,
    "duration_min": 21.26,
    "video_file": "podcast_ep49_20261210_161130.mp4",
    "thumbnail_file": "thumb_ep49_20261210_161130.jpg",
    "platform": "Local"
  },
  {
    "episode": 50,
    "topic": "L’Art de Rester Vrai dans le Confort : Quand on N’ose Plus Dire ce Dont on a Besoin",
    "date": "2026-12-11T17:37:52.774123",
    "duration_sec": 1260.78,
    "duration_min": 21.01,
    "video_file": "podcast_ep50_20261211_172422.mp4",
    "thumbnail_file": "thumb_ep50_20261211_172422.jpg",
    "platform": "Local"
  },
  {
    "episode": 51,
    "topic": "Les Secrets de l'Attachement Émotionnel",
    "date": "2026-12-12T16:32:43.555238",
    "duration_sec": 1270.91,
    "duration_min": 21.18,
    "video_file": "podcast_ep51_20261212_161730.mp4",
    "thumbnail_file": "thumb_ep51_20261212_161730.jpg",
    "platform": "Local"
  },
  {
    "episode": 52,
    "topic": "L’Art de Réparer par la Bienveillance : Quand on Se Fait du Mal pour Être Aimé",
    "date": "2026-12-13T15:29:23.541168",
    "duration_sec": 1289.05,
    "duration_min": 21.48,
    "video_file": "podcast_ep52_20261213_151634.mp4",
    "thumbnail_file": "thumb_ep52_20261213_151634.jpg",
    "platform": "Local"
  },
  {
    "episode": 53,
    "topic": "L’Art de Recalibrer le Désir : Quand l’Intimité Se Décale, Sans Se Quitter",
    "date": "2026-12-14T16:58:33.749124",
    "duration_sec": 1335.37,
    "duration_min": 22.26,
    "video_file": "podcast_ep53_20261214_163813.mp4",
    "thumbnail_file": "thumb_ep53_20261214_163813.jpg",
    "platform": "Local"
  },
  {
    "episode": 54,
    "topic": "L’Art de Mettre des Limites Tendres : Dire Non Sans Abîmer le Lien",
    "date": "2026-12-15T21:18:11.523486",
    "duration_sec": 1302.28,
    "duration_min": 21.7,
    "video_file": "podcast_ep54_20261215_210043.mp4",
    "thumbnail_file": "thumb_ep54_20261215_210043.jpg",
    "platform": "Local"
  },
  {
    "episode": 55,
    "topic": "L’Art de Revenir au Concret : Quand l’Intimité S’Effiloche et qu’on ne Sait Plus Comment Aimer",
    "date": "2026-12-16T13:13:57.838773",
    "duration_sec": 1295.8,
    "duration_min": 21.6,
    "video_file": "podcast_ep55_20261216_130039.mp4",
    "thumbnail_file": "thumb_ep55_20261216_130039.jpg",
    "platform": "Local"
  },
  {
    "episode": 56,
    "topic": "L’Art de Dire « Je T’ai Besoin » : Transformer l’Insécurité en Demande d’Amour",
    "date": "2026-12-17T08:13:05.064348",
    "duration_sec": 1337.58,
    "duration_min": 22.29,
    "video_file": "podcast_ep56_20261217_075610.mp4",
    "thumbnail_file": "thumb_ep56_20261217_075610.jpg",
    "platform": "Local"
  },
  {
    "episode": 57,
    "topic": "L’Art de Demander de l’Aide en Couple : Sortir du Solo Affectif",
    "date": "2026-12-18T07:46:01.944543",
    "duration_sec": 1314.06,
    "duration_min": 21.9,
    "video_file": "podcast_ep57_20261218_073314.mp4",
    "thumbnail_file": "thumb_ep57_20261218_073314.jpg",
    "platform": "Local"
  },
  {
    "episode": 58,
    "topic": "L’Art de Ne Plus Confondre « Être Silencieux » et « Être Sécurisé »",
    "date": "2026-12-19T07:27:44.210039",
    "duration_sec": 1275.54,
    "duration_min": 21.26,
    "video_file": "podcast_ep58_20261219_071517.mp4",
    "thumbnail_file": "thumb_ep58_20261219_071517.jpg",
    "platform": "Local"
  },
  {
    "episode": 59,
    "topic": "L’Art de Dire « Je Me Calme » : Revenir au Lien quand l’Émotion S’Embrase",
    "date": "2026-12-20T07:44:12.990604",
    "duration_sec": 1255.4,
    "duration_min": 20.92,
    "video_file": "podcast_ep59_20261220_072421.mp4",
    "thumbnail_file": "thumb_ep59_20261220_072421.jpg",
    "platform": "Local"
  },
  {
    "episode": 60,
    "topic": "L’Art de Dire « Je Choisis de Comprendre » : Désamorcer Sans S’Effacer",
    "date": "2026-12-21T08:28:37.821095",
    "duration_sec": 1288.4,
    "duration_min": 21.47,
    "video_file": "podcast_ep60_20261221_080839.mp4",
    "thumbnail_file": "thumb_ep60_20261221_080839.jpg",
    "platform": "Local"
  },
  {
    "episode": 61,
    "topic": "L’Art de Guérir la Déception : Transformer « Ce n’était pas toi » en « Je peux te rejoindre »",
    "date": "2026-12-22T08:34:40.730584",
    "duration_sec": 1303.93,
    "duration_min": 21.73,
    "video_file": "podcast_ep61_20261222_081502.mp4",
    "thumbnail_file": "thumb_ep61_20261222_081502.jpg",
    "platform": "Local"
  },
  {
    "episode": 62,
    "topic": "L’Art de Se Réconcilier avec Soi d’Abord : Apaiser le Couple sans s’Oublier",
    "date": "2026-12-23T08:23:44.032556",
    "duration_sec": 1352.99,
    "duration_min": 22.55,
    "video_file": "podcast_ep62_20261223_080501.mp4",
    "thumbnail_file": "thumb_ep62_20261223_080501.jpg",
    "platform": "Local"
  },
  {
    "episode": 63,
    "topic": "L’Art de Dire « Je ne peux pas » : Poser un Non Sécurisant sans Rupture du Lien",
    "date": "2026-12-24T08:19:51.064536",
    "duration_sec": 1262.36,
    "duration_min": 21.04,
    "video_file": "podcast_ep63_20261224_080347.mp4",
    "thumbnail_file": "thumb_ep63_20261224_080347.jpg",
    "platform": "Local"
  },
  {
    "episode": 64,
    "topic": "L’Art de Demander une Étreinte Émotionnelle : Dire « Reste » sans Tout Contrôler",
    "date": "2026-12-25T08:40:05.824134",
    "duration_sec": 1291.09,
    "duration_min": 21.52,
    "video_file": "podcast_ep64_20261225_082226.mp4",
    "thumbnail_file": "thumb_ep64_20261225_082226.jpg",
    "platform": "Local"
  },
  {
    "episode": 65,
    "topic": "L’Art de Demander la Proximité Doucement : Créer de la Sécurité Sans Harceler",
    "date": "2026-12-26T08:11:57.583938",
    "duration_sec": 1332.78,
    "duration_min": 22.21,
    "video_file": "podcast_ep65_20261226_075851.mp4",
    "thumbnail_file": "thumb_ep65_20261226_075851.jpg",
    "platform": "Local"
  },
  {
    "episode": 66,
    "topic": "L’Art de Demander la Clarté : Quand l’Amour Reste Flou (et Comment Le Rendre Stable)",
    "date": "2026-12-27T08:15:03.940741",
    "duration_sec": 1341.37,
    "duration_min": 22.36,
    "video_file": "podcast_ep66_20261227_075948.mp4",
    "thumbnail_file": "thumb_ep66_20261227_075948.jpg",
    "platform": "Local"
  },
  {
    "episode": 67,
    "topic": "L’Art de Recevoir Sans Se Dévaluer : Quand l’Amour Fait Du Bien (et qu’on n’ose plus l’accepter)",
    "date": "2026-12-28T09:24:04.917621",
    "duration_sec": 1287.23,
    "duration_min": 21.45,
    "video_file": "podcast_ep67_20261228_090414.mp4",
    "thumbnail_file": "thumb_ep67_20261228_090414.jpg",
    "platform": "Local"
  },
  {
    "episode": 68,
    "topic": "L’Art de Dire « Je T’Aime » autrement : Rendre l’Affection Audible quand les Signaux se Perdent",
    "date": "2026-12-29T09:14:13.702101",
    "duration_sec": 1286.03,
    "duration_min": 21.43,
    "video_file": "podcast_ep68_20261229_085802.mp4",
    "thumbnail_file": "thumb_ep68_20261229_085802.jpg",
    "platform": "Local"
  },
  {
    "episode": 69,
    "topic": "L’Art de Devenir un Refuge Sûr : Transformer la Peur d’Abandon en Présence",
    "date": "2026-12-30T09:06:25.619523",
    "duration_sec": 1263.8,
    "duration_min": 21.06,
    "video_file": "podcast_ep69_20261230_085034.mp4",
    "thumbnail_file": "thumb_ep69_20261230_085034.jpg",
    "platform": "Local"
  },
  {
    "episode": 70,
    "topic": "L’Art de Demander le Réassurance Qui Calme : Quand on a Besoin Sans S’Inquiéter",
    "date": "2026-12-31T09:05:50.593511",
    "duration_sec": 1258.74,
    "duration_min": 20.98,
    "video_file": "podcast_ep70_20261231_084927.mp4",
    "thumbnail_file": "thumb_ep70_20261231_084927.jpg",
    "platform": "Local"
  },
  {
    "episode": 71,
    "topic": "L’Art de Parler Quand On S’Accroche : Débloquer le Non-Dit et Relancer la Proximité",
    "date": "2027-01-01T09:20:45.098182",
    "duration_sec": 1338.47,
    "duration_min": 22.31,
    "video_file": "podcast_ep71_20270101_090332.mp4",
    "thumbnail_file": "thumb_ep71_20270101_090332.jpg",
    "platform": "Local"
  },
  {
    "episode": 72,
    "topic": "L’Art de Sortir du « Tu Devrais » : Remplacer l’Attente Judicieuse par une Demande Vivante",
    "date": "2027-01-02T08:57:26.184854",
    "duration_sec": 1316.94,
    "duration_min": 21.95,
    "video_file": "podcast_ep72_20270102_084058.mp4",
    "thumbnail_file": "thumb_ep72_20270102_084058.jpg",
    "platform": "Local"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
