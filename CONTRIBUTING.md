# Contribuer à DeviceAtlas

**Accès réservé :** ces instructions ne donnent pas la permission de modifier ou de redistribuer DeviceAtlas. Une contribution ou modification nécessite une autorisation écrite préalable du titulaire, sauf droit impératif prévu par la loi. Voir la [licence](LICENSE.md).

1. Consultez le [guide d'architecture](docs/STRUCTURE.md) et la [matrice des capacités](docs/ARCHITECTURE_ET_CAPACITES.md).
2. Préservez les fichiers existants. Toute suppression, y compris source, script, guide ou fichier fourni, doit être autorisée par le propriétaire. Utilisez des ajouts ou une copie pour les changements importants.
3. Ne créez pas de données factices présentées comme des mesures. Une source absente doit rester « non disponible ». Distinguez une observation d'une hypothèse, d'une estimation ou d'une recommandation.
4. Respectez les permissions de chaque plateforme. Ne contournez pas les protections système et ne lancez pas d'opération destructive sans l'action et la confirmation appropriées.
5. Mettez à jour les guides affectés et lancez les [tests pertinents](docs/TESTS.md). Documentez ce qui a été réellement testé et ce qui reste simulé ou non vérifié.

## Fiches de réparation

Modifiez les données dans `catalogue/build_catalog.py`, avec des cas uniques et des étapes adaptées au type d'appareil. N'inventez pas de réparation ou de certitude. Régénérez et synchronisez :

```bash
python catalogue/build_catalog.py
python mobile/sync_shared.py
python -m unittest discover -s tests -v
node tests/test_repair_ui.cjs
node tests/test_mobile_ui.cjs
```

Pour un risque de batterie, liquide, fumée ou alimentation secteur, vérifiez les consignes du fabricant et signalez clairement quand arrêter l'utilisation ou consulter un professionnel. Documentez les sources et leurs limites.

## Avant une contribution

- Ne publiez pas de rapports contenant des informations privées, adresses, identifiants, numéros de série, jetons ou mots de passe.
- N'ajoutez pas de certificat Apple, clé privée ou fichier local de configuration au dépôt.
- Une nouvelle plateforme ou une nouvelle procédure doit rester marquée non testée tant qu'un test réel n'a pas eu lieu.
- La [licence propriétaire](LICENSE.md) interdit la modification et la redistribution sans autorisation écrite, sous réserve des droits des tiers et des exceptions légales applicables.
