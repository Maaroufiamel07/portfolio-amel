import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const projects = [
  {
    number: "01",
    category: "BIG DATA",
    title: "Mise en place d’un cluster Spark",
    description:
      "Installation et configuration d’un environnement distribué avec Docker Compose : un Spark Master, deux Workers et JupyterLab pour l’exécution de traitements distribués.",
    technologies: ["Apache Spark", "Docker", "Python", "JupyterLab"],
  },
  {
    number: "02",
    category: "MACHINE LEARNING",
    title: "Segmentation des investisseurs par le risque",
    description:
      "Préparation et analyse des données, puis comparaison de trois méthodes de clustering : K-Means, Ward et DBSCAN.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "K-Means",
      "Ward",
      "DBSCAN",
    ],
  },
  {
    number: "03",
    category: "DATA ANALYSIS",
    title: "Analyse du trafic réseau ISOT",
    description:
      "Intégration et nettoyage des données réseau, analyse exploratoire et création d’un tableau de bord interactif pour visualiser le trafic.",
    technologies: ["Python", "Pandas", "Data Visualization", "Streamlit"],
  },
  {
    number: "04",
    category: "MACHINE LEARNING",
    title: "Classification du cancer du sein",
    description:
      "Développement d’un modèle de classification à partir du dataset WDBC pour distinguer les observations bénignes et malignes, avec un dashboard interactif.",
    technologies: ["Python", "Scikit-learn", "Machine Learning", "Streamlit"],
  },
];

const skills = [
  {
    title: "Data Science & Machine Learning",
    items: ["Python", "Pandas", "NumPy", "Scikit-learn", "Analyse de données"],
  },
  {
    title: "Big Data",
    items: ["Apache Spark", "PySpark", "MapReduce", "Data Lake"],
  },
  {
    title: "Développement Web",
    items: ["React", "Node.js", "Express.js", "Java", "PHP", "HTML", "CSS"],
  },
  {
    title: "Bases de données & Outils",
    items: ["SQL", "MySQL", "NoSQL", "Docker", "Git", "GitHub", "Power BI"],
  },
];

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar navbar-expand-lg navbar-light fixed-top">
        <div className="container">
          <a className="navbar-brand" href="#home">
            AM<span>.</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Ouvrir le menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <div className="navbar-nav ms-auto">
              <a className="nav-link" href="#about">À propos</a>
              <a className="nav-link" href="#skills">Compétences</a>
              <a className="nav-link" href="#experience">Expériences</a>
              <a className="nav-link" href="#projects">Projets</a>
              <a className="nav-link contact-link" href="#contact">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <section id="home" className="hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7 hero-content">
                <p className="eyebrow">PORTFOLIO • DATA & TECHNOLOGY</p>
                <h1>
                  Bonjour, je suis
                  <br />
                  <span>Amel Maaroufi.</span>
                </h1>
                <h2>
                  Étudiante en Master
                  <br />
                  Fouille, Analyse et Visualisation des Données
                </h2>
                <p className="hero-description">
                  Passionnée par la Data Science, le Machine Learning,
                  le Big Data et le développement informatique. J'aime
                  transformer les données en solutions utiles et concrètes.
                </p>

                <div className="hero-actions">
                  <a href="#projects" className="btn btn-main">
                    Découvrir mes projets
                  </a>
                  <a href="#contact" className="btn btn-outline-main">
                    Me contacter
                  </a>
                </div>

                <div className="hero-social">
                  <a
                    href="https://github.com/Maaroufiamel07"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub ↗
                  </a>
                  <span>•</span>
                  <a href="mailto:maaroufiamel7@gmail.com">Email ↗</a>
                </div>
              </div>

              <div className="col-lg-5 text-center hero-image-column">
                <div className="hero-image-frame">
                  <img src="/amal.jpeg" alt="Amel Maaroufi" />
                </div>
                <div className="image-caption">
                  <span className="caption-dot"></span>
                  Data Science & Development
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-padding">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">QUI SUIS-JE ?</p>
              <h2>À propos de moi</h2>
            </div>

            <div className="about-card">
              <p>
                Je suis titulaire d'une licence en Business Computing,
                spécialité Business Information System, et actuellement
                étudiante en Master Fouille, Analyse et Visualisation des
                Données. Mon parcours combine le développement informatique,
                l'analyse des données et les technologies de l'intelligence
                artificielle.
              </p>
              <p>
                À travers mes projets académiques et mes expériences
                professionnelles, j'ai travaillé sur des applications web,
                des modèles de Machine Learning, la visualisation des données
                et les environnements Big Data. Je suis motivée par
                l'apprentissage continu et la résolution de problèmes.
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="section-padding skills-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MON SAVOIR-FAIRE</p>
              <h2>Compétences techniques</h2>
              <p className="section-subtitle">
                Des compétences variées en analyse, développement et
                technologies des données.
              </p>
            </div>

            <div className="row g-4">
              {skills.map((group) => (
                <div className="col-md-6" key={group.title}>
                  <div className="skill-card">
                    <h3>{group.title}</h3>
                    <div className="skill-tags">
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section-padding">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MON PARCOURS</p>
              <h2>Expériences professionnelles</h2>
            </div>

            <div className="experience-list">
              <article className="experience-card">
                <div className="experience-date">Janvier 2025 — Mai 2025</div>
                <div>
                  <h3>Stage en développement Full Stack</h3>
                  <h4>MajestEYE</h4>
                  <p>
                    Évolution d'une application de gestion des espaces de
                    stagiaires, ajout de fonctionnalités de réservation,
                    suivi des tâches et amélioration de l'expérience utilisateur.
                  </p>
                </div>
              </article>

              <article className="experience-card">
                <div className="experience-date">Juillet 2024 — Septembre 2024</div>
                <div>
                  <h3>Stage en développement web</h3>
                  <h4>MajestEYE</h4>
                  <p>
                    Développement d'une application web de gestion des espaces
                    de stagiaires, participation à la création de l'interface
                    utilisateur et à la conception de la base de données.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="projects" className="section-padding projects-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MES RÉALISATIONS</p>
              <h2>Projets sélectionnés</h2>
              <p className="section-subtitle">
                Des projets qui illustrent mon parcours en Data Science,
                Machine Learning et Big Data.
              </p>
            </div>

            <div className="row g-4">
              {projects.map((project) => (
                <div className="col-lg-6" key={project.number}>
                  <article className="project-card">
                    <div className="project-top">
                      <span className="project-number">{project.number}</span>
                      <span className="project-category">{project.category}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-padding contact-section">
          <div className="container">
            <div className="contact-card">
              <p className="eyebrow">TRAVAILLONS ENSEMBLE</p>
              <h2>Un projet ou une opportunité ?</h2>
              <p>
                Je suis ouverte aux opportunités de stage et aux échanges
                professionnels dans les domaines de la Data Science et du
                développement informatique.
              </p>
              <a
                href="mailto:maaroufiamel7@gmail.com"
                className="btn btn-main"
              >
                Envoyer un email ↗
              </a>

              <div className="contact-links">
                <a href="mailto:maaroufiamel7@gmail.com">
                  maaroufiamel7@gmail.com
                </a>
                <a
                  href="https://github.com/Maaroufiamel07"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Amel Maaroufi. Tous droits réservés.</p>
          <a href="#home">Retour en haut ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;