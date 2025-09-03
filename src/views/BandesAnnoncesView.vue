<script setup>
import TrailerPlayer from '@/components/TrailerPlayer.vue'

const trailers = [
    { id: 1, title: 'EXIT 8', year: 2025, youtubeId: 'r70RxI6DZj0' },
    { id: 2, title: 'Ciudad sin sueño', year: 2025, youtubeId: 'opdEIA7W2jE' },
    { id: 3, title: 'Adieu Jean-Pat', year: 2025, youtubeId: 'zI24JlU35R0' },
    { id: 4, title: 'Fils de', year: 2025, youtubeId: '3XjuwyFUu6A' },
    { id: 5, title: 'Dans l\'ombre de Marlow', year: 2025, youtubeId: 'i8_4HxekA-c' },
    { id: 6, title: 'La Casa', year: 2025, youtubeId: '8Zx82S8P_dU' },
]
</script>

<template>
    <section class="wrap">



        <article class="featured">
            <h2 class="">Film du moment</h2>
            <TrailerPlayer embedId="oL6jZqExlIk" />
            
        </article>


        <h1>Sorties cinéma de la semaine</h1>


        <ul class="grid" role="list">
            <li v-for="t in trailers" :key="t.youtubeId" class="card">
                <figure>
                    <TrailerPlayer :embedId="t.youtubeId" />
                    <figcaption class="caption">
                        <strong>{{ t.title }}</strong> <br>
                        Sortie en {{ t.year }}
                    </figcaption>
                </figure>
            </li>
        </ul>
    </section>
</template>



<style scoped>
main{
    height: 100vh;
}
h1,h2 {
    text-align: center;
    margin-bottom: 2rem;
    border: solid 1px;
    font-size: 4rem;
    background-color: beige;
}

h3 {
    text-align: center;
    margin: 1rem 0;
}

.wrap {
    max-width: 1100px;
    margin: 2rem auto;
    padding: 0 1rem;
}

.h2 {
    margin: .5rem 0 1rem;
    font-size: 1.5rem;
    font-weight: 600;
}

.featured {
    margin-bottom: 2rem;
}

.legend {
    color: #64748b;
    margin-top: .5rem;
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1rem;
    list-style: none;
    padding: 0;
    margin: 0;
}

.card {
    background: beige;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 12px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, .05);
}

.caption {
    margin-top: .5rem;
    font-size: 1.2rem;
    text-align: center;
}
</style>
