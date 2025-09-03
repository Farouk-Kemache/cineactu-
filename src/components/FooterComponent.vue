<template>

    <footer class="site-footer">
        <div class="container footer-grid" role="contentinfo">

            <div class="footer-brand">
                <a class="logo" href="#accueil">
                    <img src="/src/Images/Logo ciné actu.png" alt="Logo Ciné Actu" height="48">
                </a>
                <p class="footer-tagline"><strong>L'actualité cinéma pour tous.</strong> </p>
            </div>


            <nav aria-label="Navigation du pied de page" class="footer-nav">
                <h2 class="sr-only">Liens utiles</h2>
                <ul class="footer-menu">
                    <li><a href="#accueil">Accueil</a></li>
                    <li><a href="#sorties">Sorties</a></li>
                    <li><a href="#bandes-annonces">Bandes-annonces</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><a href="/accessibilite.html">Accessibilité</a></li>
                    <li><a href="/mentions-legales.html">Mentions légales</a></li>
                </ul>
            </nav>

            <!-- Partie Contact -->
            <section aria-labelledby="footer-contact" class="footer-contact">
                <h2 id="footer-contact" class="footer-title">Contact</h2>
                <address>
                    Rédaction : <a href="mailto:redaction@cineactu.test">redaction@cineactu.test</a><br>

                </address>

                <ul class="footer-social" aria-label="Réseaux sociaux">
                    <li><a href="#" aria-label="Suivez-nous sur X " target="_blank" rel="noopener">X</a></li>
                    <li><a href="#" aria-label="Suivez-nous sur Instagram " target="_blank" rel="noopener">Instagram</a>
                    </li>
                    <li><a href="#" aria-label="Suivez-nous sur YouTube " target="_blank" rel="noopener">YouTube</a>
                    </li>
                </ul>
            </section>

            <!-- Partie Newsletter  -->
            <form class="footer-form" aria-labelledby="footer-form-titre">
                <h2 id="footer-form-titre" class="footer-title">Rester informé</h2>
                <p class="footer-help">Actus, sorties et festivals – 1 email par semaine.</p>
                <label for="nl-email">Email</label>
                <div class="footer-input-row">
                    <input id="nl-email" name="email" type="email" autocomplete="email" required
                        placeholder="votre@email.fr">
                    <button type="submit">S’inscrire</button>
                </div>
                <p class="footer-legal">En vous inscrivant, vous acceptez notre <a
                        href="/confidentialite.html">politique de confidentialité</a>.</p>
            </form>
        </div>

        <div class="footer-bottom">
            <p>© <span id="year">2025</span> Ciné Actu | Tous droits réservés.</p>
            <a href="#accueil" class="back-to-top" aria-label="Revenir en haut de page">Haut de page ↑</a>
        </div>
    </footer>

</template>

<style scoped>
.site-footer {
    margin-top: 3rem;
    background: beige;
    color: black;
    border-top: 1px solid rgba(255, 255, 255, .12);
}

.site-footer a {
    color: #9cc9ff;
    text-underline-offset: .18em;
}

.site-footer a:hover {
    text-decoration: none;
}

.footer-grid {
    width: min(1100px, 92%);
    margin-inline: auto;
    display: grid;
    gap: 1.25rem;
    padding: 1.5rem 0;
}

.footer-brand p {
    margin: .5rem 0 0;
    color: black;
    font-size: 1.3rem;

}






/* ---Partie Responsive --- */
@media (max-width: 768px) {
    .main-nav .menu {
        flex-direction: column;
        gap: 1rem;
        position: absolute;
        top: 60px;
        right: 5%;
        background: #1a1a22;
        padding: 1rem;
        border-radius: 12px;
        display: none;
    }

    .main-nav.open .menu {
        display: flex;
    }
}

/*--RESPONSIVE FOOTER */

@media (min-width: 820px) {
    .footer-grid {
        grid-template-columns: 1.1fr 1fr 1fr 1fr;
        align-items: start;
    }
}

/* Brand */
.footer-brand .logo img {
    display: block;
    height: 48px;
    width: auto;
}

.footer-tagline {
    margin: .5rem 0 0;
    color: #b7b7c8;
}

/* Footer nav */
.footer-nav .footer-menu {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: .4rem;
}

.footer-nav a {
    text-decoration: none;
}

.footer-nav a:focus-visible {
    outline: 3px solid #ffd166;
    outline-offset: 2px;
    border-radius: 6px;
}

/* Contact */
.footer-contact address {
    font-style: normal;
    color: #b7b7c8;
}

.footer-social {
    list-style: none;
    padding: 0;
    margin: .5rem 0 0;
    display: flex;
    gap: .75rem;
    flex-wrap: wrap;
}

.footer-social a {
    text-decoration: none;
    padding: .25rem .5rem;
    border: 1px solid rgba(255, 255, 255, .2);
    border-radius: 999px;
}

/* Form newsletter */
.footer-form label {
    display: block;
    font-weight: 600;
    margin: .25rem 0;
}

.footer-input-row {
    display: flex;
    gap: .5rem;
}

.footer-input-row input {
    flex: 1;
    padding: .6rem .7rem;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, .18);
    background: #181820;
    color: #fff;
}

.footer-input-row button {
    padding: .6rem .9rem;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, .18);
    background: #7c5cff;
    color: #fff;
    font-weight: 700;
    cursor: pointer;
}

.footer-help {
    color: #b7b7c8;
    margin: .25rem 0 .5rem;
}

.footer-legal {
    color: #b7b7c8;
    font-size: .9rem;
}

/* Bas de page */
.footer-bottom {
    border-top: 1px solid rgba(255, 255, 255, .12);
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    width: min(1100px, 92%);
    margin-inline: auto;
    padding: .9rem 0 1.2rem;
}

.back-to-top {
    text-decoration: none;
}

/* Accessibilité utilitaires */
.sr-only {
    position: absolute !important;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

:focus-visible {
    outline: 3px solid #ffd166;
    outline-offset: 2px;
    border-radius: 6px;
}

/* Petits écrans */
@media (max-width: 520px) {
    .footer-input-row {
        flex-direction: column;
    }

    .footer-input-row button {
        width: 100%;
    }
}
</style>