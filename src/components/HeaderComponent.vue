



<template>

 <header class="site-header">

    <div class="logo"><a> 
      <img src="/src/Images/Logo ciné actu.png" alt="Logo Ciné Actu">
    </a>
    <p class="footer-tagline"><strong>L'actualité cinéma pour tous.</strong></p></div>
    

    <nav aria-label="Menu principal" class="main-nav">
      <ul class="menu">
        <li><RouterLink to="/" aria-current="page">Accueil</RouterLink></li>
        <!-- <li><RouterLink to="/sorties">Sorties</RouterLink></li> -->
        <li><RouterLink to="/bandes-annonces">Bandes-annonces</RouterLink></li>
        <li><RouterLink to="/contact">Contact</RouterLink></li>
      </ul>
    </nav>
  </header>

</template>

<style scoped>

.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 5%;
  background: beige; /* couleur de fond sombre */
  color: white;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.logo img {
  height: 60px;
  width: auto;
  display: block;

}

.logo p {
  font-size: 1.3rem;
  margin: 0;
  text-align: center;
  color: black;
}

.main-nav .menu {
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
}

.main-nav li {
  list-style: none;
}

.main-nav a {
  color: black;
  text-decoration: none;
  font-weight: 600;
  font-size: 2rem;
  padding: 6px 0;
  position: relative;
}

.main-nav a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -3px;
  width: 0%;
  height: 2px;
  background: #ff3b30; 
  transition: width 0.3s ease;
}

.main-nav a:hover::after,
.main-nav a:focus::after,
.main-nav a[aria-current="page"]::after {
  width: 100%;
}



</style>