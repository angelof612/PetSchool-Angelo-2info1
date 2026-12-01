<script setup>
import { onMounted, ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const route = useRoute();
const API_URL = 'http://localhost:3000';
// exibir informações do pet e do tutor
const pet = ref({});
const tutor = ref({});

async function carregarPet() {
  // exibindo os dados do Id do Pet
  const idPet = route.params.id;
  console.log('ID do Pet:', idPet);

  const respostaPet = await fetch(`${API_URL}/pets/${idPet}`);
  pet.value = await respostaPet.json();

  const respostaTutor = await fetch(`${API_URL}/tutores/${pet.value.tutorId}`);
  tutor.value = await respostaTutor.json();
}

onMounted(carregarPet);
</script>

<template>
  <div class="pet-details-page">
    <h1>Nome do Pet: {{ pet.nome }}</h1>
    <p>Espécie: {{ pet.especie }}</p>
    <p>Nome do Tutor: {{ tutor?.nome }}</p>

    <button class="btn btn-default">
      <RouterLink :to="{ name: 'pets' }"> Voltar </RouterLink>
    </button>
  </div>
</template>

<style scoped>
.pet-details-page {
  max-width: 760px;
  background: #fff;
  border: 1px solid #dde4ea;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 14px rgb(38 52 66 / 6%);
}

.pet-details-page h1 {
  margin-bottom: 1rem;
  color: #263442;
  font-size: clamp(2rem, 3vw, 2.65rem);
  font-weight: 800;
  letter-spacing: -0.02em;
}

.pet-details-page p {
  margin-bottom: 0.65rem;
  color: #667580;
  font-size: 1.05rem;
}

.pet-details-page .btn-default {
  margin-top: 0.75rem;
  border: 1px solid #237cbd;
  color: #237cbd;
}

.pet-details-page .btn-default a {
  color: inherit;
  text-decoration: none;
}
</style>
