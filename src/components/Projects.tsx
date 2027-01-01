import styles from './Projects.module.css'

type Project = {
  name: string;
  image: string;
  link: string;
  description: string;
  tags?: string[];
}

const projectList: Project[] = [
  {
    name: "Bienvenue Real Estate",
    image: "/images/bienvenue-realestate.png",
    link: "https://www.bienvenue-realestate.com/fr",
    description: "Site web informatif pour une agence immobilière située à Dubaï.",
    tags: ["Odoo", "SEO", "Responsive Design"]
  },
  {
    name: "DocSnitch Immo",
    image: "/images/docsnitch-immo.png",
    link: "https://docsnitch.netlify.app/fr",
    description: "Outil qui transforme les brochures et grilles de prix de promoteurs en proposition d’investissement : chaque donnée est vérifiée dans sa source, et les doutes sont validés par l’agent.",
    tags: ["Next.js", "TypeScript", "PostgreSQL"]
  },
  {
    name: "Croustibelle",
    image: "/images/croustibelle.png",
    link: "/croustibelle/index.html",
    description: "Cas fictif de démonstration : quand un salarié de restaurant s’absente, l’automatisation contacte les collègues disponibles par e-mail et met le planning à jour dès la première réponse.",
    tags: ["Make", "Google Sheets", "Automatisation"]
  },
  {
    name: "Garage Tournevire",
    image: "/images/garage-tournevire.webp",
    link: "/garage/index.html",
    description: "Cas fictif de démonstration : refonte du site d’un garage de quartier, avec comparaison avant/après. Le client coche ses travaux, et le prix et l’heure de retour s’affichent aussitôt.",
    tags: ["Astro", "UX/UI", "Écoconception"]
  },
  {
    name: "Machine Learning MNIST",
    image: "/images/mnist.png",
    link: "https://mnist-web-three.vercel.app/",
    description: "Un modèle de reconnaissance de chiffres écrit à la main, intégré dans une app React avec un canvas interactif.",
    tags: ["React", "ML", "Canvas"]
  },
  {
    name: "Laylow Green Pill",
    image: "/images/green_pill_laylow.png",
    link: "https://laylow-creative-album.netlify.app/",
    description: "Projet personnel, non officiel : site créatif inspiré de l’univers de Laylow, combinant animations, son et UI immersive.",
    tags: ["Next.js", "IA Générative", "Animations"]
  },
  {
    name: "Anime Database",
    image: "/images/anime_database.png",
    link: "https://anime-database-application.netlify.app/",
    description: "Application de base de données d'animes, permettant de rechercher et de filtrer des animes par genre et popularité.",
    tags: ["React", "API Kitsu", "UI/UX"]
  },
  {
    name: "Pokedex from Pokemon",
    image: "/images/pokedex.png",
    link: "https://biigsaam.github.io/Pokedex-From-Pokemon/",
    description: "Pokedex interactif utilisant l'API de Pokémon pour afficher des informations sur les Pokémon.",
    tags: ["JavaScript", "API Pokémon", "CSS Animations"]
  }
]

const Projects = () => {
  return (
    <section className={styles.projects} id="projects">
    <div className={styles.container}>
      <h2 className={styles.title}>
        Projets
        <span className={styles.underline}></span>
      </h2>
      <div className={styles.grid}>
        {projectList.map((project) => (
          <a
            className={styles.card}
            href={project.link}
            target="_blank"
            rel="noopener"
            key={project.name}
          >
            <img src={project.image} alt={project.name} className={styles.image}/>
            <div className={styles.content}>
              <div className={styles.name}>{project.name}</div>
              <div className={styles.tags}>
                {project.tags && project.tags.map(tag =>
                  <span className={styles.tag} key={tag}>{tag}</span>
                )}
              </div>
              <div className={styles.description}>{project.description}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
  )
}

export default Projects;