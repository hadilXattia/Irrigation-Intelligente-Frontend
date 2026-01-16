#  Frontend – Application d’Arrosage Intelligent

##  Présentation générale

Ce dossier contient le **frontend de l’application d’arrosage intelligent**, développé avec **Angular**.

L’application permet :

* de gérer les **stations météo**
* de gérer les **programmes d’arrosage**
* de consulter les **prévisions météo**
* de visualiser un **dashboard récapitulatif**

Le frontend communique avec le **backend microservices** via un **API Gateway Spring Cloud**, exposé sur le port `8080`.

---

## Architecture technique

* **Framework** : Angular (standalone components)
* **Langage** : TypeScript
* **Architecture** : Component / Service / Model
* **Communication backend** : HTTP (REST API)
* **Gateway** : Spring Cloud Gateway
* **Backend** : Microservices (Météo, Arrosage)

---



##  Description des composants

###  DashboardComponent

* Affiche un résumé global de l’application
* Montre :

  * la dernière prévision météo
  * le nombre de programmes d’arrosage
  * le nombre de journaux d’arrosage

Les données sont chargées via :

* `MeteoService`
* `ArrosageService`

---

###  ProgrammeListComponent

* Permet :

  * d’afficher la liste des programmes d’arrosage
  * d’ajouter un nouveau programme
  * de supprimer un programme
* Chaque programme est **lié à une station météo** via `stationId`

Champs principaux :

* nom
* station météo
* heure de début
* durée
* état actif / inactif

---

###  StationListComponent

* Affiche la liste des stations météo disponibles
* Les stations sont récupérées depuis le **microservice météo**

---

## Services Angular

###  MeteoService

Responsabilités :

* Récupérer les stations météo
* Récupérer les prévisions météo

Exemple d’endpoint consommé :

```ts
GET http://localhost:8080/meteo/api/stations
```

---

### 🚰 ArrosageService

Responsabilités :

* Gérer les programmes d’arrosage
* Gérer les journaux d’arrosage

Exemples d’endpoints :

```ts
GET  /arrosage/api/programmes
POST /arrosage/api/programmes
DELETE /arrosage/api/programmes/{id}
```

---


---

## ⚙️ Configuration des environnements

Fichier : `src/environments/environment.ts`

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080'
};
```

📌 Tous les appels HTTP passent par le **API Gateway**.

---

## ▶️ Lancement du projet

### 1️⃣ Installer les dépendances

```bash
npm install
```

---

### 2️⃣ Lancer l’application Angular

```bash
ng serve
```

📍 Application disponible sur :

```
http://localhost:4200
```

---

## 🔗 Connexion avec le backend Docker

⚠️ Le backend est lancé via **Docker Compose**.

Assurez-vous que :

* Docker est lancé
* Tous les conteneurs backend sont actifs :

  * eureka-server
  * api-gateway
  * meteo-service
  * arrosage-service

Commande backend :

```bash
docker-compose up --build
```

---

## Problèmes courants

### Erreur CORS

**Cause** :

* Le backend ne retourne pas les headers CORS

**Solution** :

* En train de résoudre

---



## Auteur

Projet réalisé dans le cadre d’un **projet académique** sur les **microservices et systèmes distribués**.

---


