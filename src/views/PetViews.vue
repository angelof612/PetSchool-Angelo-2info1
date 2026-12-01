<script setup>
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';

const API_URL = 'http://localhost:3000';

const pets = ref([]);
const tutores = ref([]);
const loading = ref(true);

async function carregarDados() {
  const respostaPets = await fetch(`${API_URL}/pets`);
  pets.value = await respostaPets.json();

  console.log('Pets:', pets.value);

  const respostaTutores = await fetch(`${API_URL}/tutores`);
  tutores.value = await respostaTutores.json();

  console.log('Tutores:', tutores.value);

  loading.value = false;
}

function nomeDoTutor(tutorId) {
  for (const tutor of tutores.value) {
    console.log('tutor', tutorId);
    // tutor.id == tutorId
    if (tutor.id === tutorId) {
      return tutor.nome;
    }
  }
  return 'Tutor Não Encontrado!';
}

async function excluirPet(id) {
  const confirmarExclusao = window.confirm('Deseja realmente excluir o pet?');

  if (confirmarExclusao) {
    // Lógica para excluir o pet
    await fetch(`${API_URL}/pets/${id}`, {
      method: 'DELETE',
    });
    // Recarrega os dados após a exclusão
    await carregarDados();
  }
}

// Recebe o tutorId do pet e procura o tutor correspondente.
onMounted(carregarDados);
</script>

<template>
  <div class="pet-list-page">
    <header class="mb-4">
      <h1 class="text-2xl font-bold">Listagem de Pets</h1>
      <p class="text-body-secondary mb-0">
        Listagem dos Pets cadastrados no sistema.
      </p>
    </header>

    <RouterLink
      class="btn btn-primary"
      :to="{ name: 'addPet' }"
    >
      Adicionar Pet
    </RouterLink>

    <table class="table table-striped table-hover">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Especie</th>
          <th>Tutor</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="pet in pets"
          :key="pet.id"
        >
          <td>{{ pet.id }}</td>
          <td>{{ pet.nome }}</td>
          <td>{{ pet.especie }}</td>
          <td>{{ nomeDoTutor(pet.tutorId) }}</td>
          <td>
            <div class="pet-actions">
              <RouterLink :to="`/pets/${pet.id}`">Visualizar</RouterLink>
              <button
                class="btn btn-sm btn-danger"
                @click="excluirPet(pet.id)"
              >
                Excluir
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.pet-list-page {
  width: 100%;
}

.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.page-header h1 {
  margin: 0;
  font-size: clamp(2.1rem, 3vw, 3rem);
  font-weight: 800;
  color: #263442;
  letter-spacing: -0.02em;
}

.page-header p {
  margin: 0.35rem 0 0;
  color: #667580;
  font-size: 1.05rem;
}

.table {
  margin-top: 1.25rem;
  background: #fff;
  border: 1px solid #dde4ea;
  border-radius: 10px;
  overflow: hidden;
}

.table thead th {
  background: #edf2ef;
  color: #34453e;
  padding: 0.85rem 0.8rem;
  vertical-align: middle;
}

.table tbody td {
  padding: 0.85rem 0.8rem;
  vertical-align: middle;
}

.pet-actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.pet-actions .btn-link,
.pet-actions a {
  text-decoration: none;
  color: #237cbd;
  font-weight: 600;
}

.pet-actions .btn-link:hover,
.pet-actions a:hover {
  color: #1d6da8;
  text-decoration: underline;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
  }

  .page-header .btn {
    width: 100%;
  }
}
</style>
