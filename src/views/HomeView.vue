<template>
  <main class="wrap">
    <!-- Présentation -->
    <section class="presentation">
      <h1>Bienvenue sur Ciné Actu</h1>
      <p class="tagline">
        Toute l’actualité cinéma pour tous : sorties, bandes-annonces et critiques.
      </p>
    </section>

    
    <section class="movies" aria-labelledby="now-title">
      <h2 id="now-title">À l’affiche en ce moment</h2>
      <ul class="movie-list" role="list">
        <li v-for="m in movies" :key="m.id" class="movie-card">
          <figure>
            <img
              :src="m.poster"
              :alt="`Affiche du film ${m.title}`"
              class="thumb"
            />
            <figcaption>{{ m.title }} <br>
                             Sortie en {{ m.year }}</figcaption>
          </figure>
        </li>
      </ul>
    </section>
  </main>
</template>

<script setup>
const movies = [
  {
    id: 1,
    title: 'Y a-t-il un flic pour sauver le monde ? ',
    year: 2024,
    poster: 'https://www.themoviedb.org/t/p/w1280/dIOzuzx0CLYpNLx1Yf44cykyYX5.jpg' 
  },
  {
    id: 2,
    title: 'EDDINGTON',
    year: 2023,
    poster: 'https://www.themoviedb.org/t/p/w1280/8yA7esHh0L3vOl60Qyf4mfBTmMh.jpg' 
  },
  {
    id: 3,
    title: 'Barbie',
    year: 2023,
    poster: 'https://image.tmdb.org/t/p/w300/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg'
  },
  {
    id: 4,
    title: 'Spider-Man: Across the Spider-Verse',
    year: 2023,
    poster: 'https://image.tmdb.org/t/p/w300/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg'

  },
  {
    id: 5,
    title: 'Avatar: The Way of Water',
    year: 2022,
    poster: 'https://image.tmdb.org/t/p/w300/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg'
  }


]
</script>

<style scoped>
.wrap {
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem;
}
.presentation {
  text-align: center;
  margin: 2rem 0;
}
.tagline {
  font-size: 1.2rem;
  color: #64748b;
}
.movie-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
  list-style: none;
  padding: 0;
}
.movie-card {
  text-align: center;
}
.thumb {
  width: 100%;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0,0,0,.2);
}
figcaption {
  font-size: .9rem;
  margin-top: .25rem;
}

.now-title{
    text-decoration: underline;
    color: black;
}
</style>
