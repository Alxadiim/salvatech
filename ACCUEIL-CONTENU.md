# Contenu de la page d'accueil

## Hero

### Des systèmes qui donnent de l'avance à votre entreprise.

Salva Tech transforme vos opérations en résultats mesurables : une gestion mieux maîtrisée pour les PME et une ingénierie data fiable pour les organisations en croissance.

**Technologie utile. Décisions plus sûres.**

- **Espace PME & Commerces** : Modernisez votre gestion, sécurisez vos stocks et équipez vos équipes.
- **Espace Entreprises & Grands Comptes** : Industrialisez vos données, vos APIs et vos processus métiers.

Actions : **Parler à un expert** | **Demander un cadrage**

## Nos Services

Des solutions concrètes pour mieux piloter, automatiser et faire grandir votre activité.

### Solutions de Gestion & Infrastructure

_Pour les PME & commerces_

Nous intégrons les outils reconnus qui correspondent à votre activité et vous livrons un environnement de travail fiable, simple à utiliser et prêt à évoluer.

- **Une gestion enfin centralisée** : Intégration de Sage, Odoo ou Dolibarr selon vos priorités.
- **Des stocks sous contrôle** : Moins de ruptures, moins de pertes et une visibilité claire sur vos marges.
- **Un parc opérationnel dès le premier jour** : Fourniture, installation et sécurisation de vos équipements informatiques.

### Ingénierie Data & Automatisation

_Pour les directions techniques & grands comptes_

Nous fiabilisons vos flux d'information et automatisons les tâches qui ralentissent vos équipes, avec une architecture conçue pour durer.

- **Des données disponibles au bon moment** : Pipelines ETL et bases structurées pour des décisions plus rapides.
- **Des processus qui tournent sans friction** : Automatisation des tâches répétitives et des intégrations métiers.
- **Des services prêts à monter en charge** : APIs robustes et systèmes backend conçus pour vos exigences.

## Présentation

Salva Tech est un partenaire technologique basé au Sénégal. Nous aidons les dirigeants à mieux piloter leur activité et les équipes techniques à fiabiliser leurs opérations.

Notre approche commence par vos enjeux métier : comprendre où se perd le temps, où se cache le risque et quelles informations manquent à la décision. Nous intégrons des solutions de gestion leaders pour les PME, puis mobilisons notre expertise en données et en automatisation lorsque vos exigences grandissent.

## Notre Stack Technique

Python, FastAPI, Django, ETL, PostgreSQL, NoSQL, Docker, CI/CD, Selenium.

## Structure HTML/Tailwind

```html
<section
  class="bg-slate-950 px-6 py-24 text-white"
  aria-labelledby="hero-title"
>
  <div class="mx-auto max-w-6xl">
    <p class="mb-3 text-sm font-bold uppercase tracking-widest text-cyan-400">
      Technologie utile. Décisions plus sûres.
    </p>
    <h1
      id="hero-title"
      class="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl"
    >
      Des systèmes qui donnent de l'avance à votre entreprise.
    </h1>
    <p class="mt-6 max-w-3xl text-lg text-slate-300">
      Salva Tech transforme vos opérations en résultats mesurables : une gestion
      mieux maîtrisée pour les PME et une ingénierie data fiable pour les
      organisations en croissance.
    </p>
    <div class="mt-12 grid gap-4 lg:grid-cols-2">
      <a
        href="#gestion"
        class="flex items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-6 transition hover:-translate-y-1 hover:border-orange-400"
      >
        <span class="text-2xl" aria-hidden="true">&#128188;</span
        ><span
          ><strong class="block">Espace PME &amp; Commerces</strong
          ><small class="mt-1 block text-slate-300"
            >Modernisez votre gestion, sécurisez vos stocks et équipez vos
            équipes.</small
          ></span
        >
      </a>
      <a
        href="#data"
        class="flex items-center gap-4 rounded-lg border border-white/20 bg-white/10 p-6 transition hover:-translate-y-1 hover:border-orange-400"
      >
        <span class="text-2xl" aria-hidden="true">&#128202;</span
        ><span
          ><strong class="block">Espace Entreprises &amp; Grands Comptes</strong
          ><small class="mt-1 block text-slate-300"
            >Industrialisez vos données, vos APIs et vos processus
            métiers.</small
          ></span
        >
      </a>
    </div>
  </div>
</section>

<section
  id="services"
  class="bg-slate-100 px-6 py-20"
  aria-labelledby="services-title"
>
  <div class="mx-auto max-w-6xl">
    <div class="mx-auto mb-12 max-w-2xl text-center">
      <h2 id="services-title" class="text-3xl font-bold text-slate-900">
        Nos Services
      </h2>
      <p class="mt-3 text-lg text-slate-600">
        Des solutions concrètes pour mieux piloter, automatiser et faire grandir
        votre activité.
      </p>
    </div>
    <div class="grid gap-6 lg:grid-cols-2">
      <article
        id="gestion"
        class="rounded-lg border-t-4 border-cyan-500 bg-white p-8 shadow-lg"
      >
        <p class="text-xs font-bold uppercase tracking-widest text-slate-500">
          Pour les PME &amp; commerces
        </p>
        <h3 class="mt-2 text-2xl font-bold text-slate-900">
          Solutions de Gestion &amp; Infrastructure
        </h3>
        <p class="mt-4 text-slate-600">
          Nous intégrons Sage, Odoo ou Dolibarr et livrons un environnement
          fiable, simple à utiliser et prêt à évoluer.
        </p>
        <ul class="mt-6 space-y-4 text-slate-700">
          <li>
            <strong>Une gestion centralisée</strong> : vos opérations réunies
            dans un outil adapté.
          </li>
          <li>
            <strong>Des stocks sous contrôle</strong> : moins de ruptures et une
            meilleure visibilité sur vos marges.
          </li>
          <li>
            <strong>Un parc opérationnel</strong> : fourniture, installation et
            sécurisation de vos équipements.
          </li>
        </ul>
      </article>
      <article
        id="data"
        class="rounded-lg border-t-4 border-orange-500 bg-white p-8 shadow-lg"
      >
        <p class="text-xs font-bold uppercase tracking-widest text-slate-500">
          Pour les directions techniques &amp; grands comptes
        </p>
        <h3 class="mt-2 text-2xl font-bold text-slate-900">
          Ingénierie Data &amp; Automatisation
        </h3>
        <p class="mt-4 text-slate-600">
          Nous fiabilisons vos flux d'information et automatisons les tâches qui
          ralentissent vos équipes.
        </p>
        <ul class="mt-6 space-y-4 text-slate-700">
          <li>
            <strong>Des données disponibles au bon moment</strong> : pipelines
            et bases structurées.
          </li>
          <li>
            <strong>Des processus sans friction</strong> : automatisation des
            tâches et intégrations métiers.
          </li>
          <li>
            <strong>Des services évolutifs</strong> : APIs robustes conçues pour
            vos exigences.
          </li>
        </ul>
      </article>
    </div>
  </div>
</section>

<section class="px-6 py-16 text-center" aria-labelledby="stack-title">
  <h2 id="stack-title" class="text-2xl font-bold text-slate-900">
    Notre Stack Technique
  </h2>
  <p class="mx-auto mt-3 max-w-2xl text-slate-600">
    Des technologies choisies pour la robustesse, la sécurité et la
    maintenabilité.
  </p>
  <p class="mt-6 text-sm text-slate-500">
    Python · FastAPI · Django · ETL · PostgreSQL · NoSQL · Docker · CI/CD ·
    Selenium
  </p>
</section>
```
