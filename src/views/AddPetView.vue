<script setup>
import { onMounted, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';

const novoPet = ref({
  nome: '',
  especie: '',
  tutorId: '',
});

const router = useRouter();

// aqui estou declarando a API que vai retornar a listagem de todos os pets
// será reponsavel por cadastrar novos pets

const API_URL = 'http://localhost:3000';

const tutores = ref({});

async function carregarTutores() {
  const resposta = await fetch(`${API_URL}/tutores`);
  console.log('load tutores', tutores);
  tutores.value = await resposta.json();
}

async function salvarPet() {
  await fetch(`${API_URL}/pets`, {
    method: 'POST',
    header: {
      'Content-type': 'application/json',
    },
    body: JSON.stringify(novoPet.value),
  });
  router.push('/pets');
}

onMounted(carregarTutores);
</script>

<template>
  <div class="pet-form-page">
    <header class="mb-4">
      <h1 class="text-2xl font-bold">Listagem de Pets</h1>
      <p class="text-body-secondary mb-0">Cadastro de Pets no sistema.</p>
    </header>

    <RouterLink
      class="btn btn-primary"
      :to="{ name: 'addPet' }"
    >
      Adicionar Pet
    </RouterLink>

    <p v-if="carregandoTutores">Carregando Tutores ...</p>
    <div v-else>
      <p
        v-if="erro"
        class="alert alert-danger"
        role="alert"
      >
        {{ erro }}
      </p>
    </div>

    <form @submit.prevent="salvarPet">
      <div class="col-md-6">
        <label
          for="nome"
          class="form-label"
        >
          Nome do Pet
        </label>

        <input
          type="text"
          id="nome"
          v-model="novoPet.nome"
          class="form-control"
          required
        />
      </div>

      <div class="col-md-6">
        <label
          for="nome"
          class="form-label"
        >
          Espécie
        </label>

        <select
          id="especie"
          v-model="novoPet.especie"
          class="form-select"
          required
        >
          <option
            value=""
            disabled
          >
            Selecione a Espécie
          </option>
          <option value="Cachorro">Cachorro</option>
          <option value="Gato">Gato</option>
        </select>
      </div>

      <div class="col-md-6">
        <label
          for="tutor"
          class="form-label"
        >
          Tutor
        </label>

        <select
          id="tutor"
          v-model="novoPet.tutorId"
          class="form-select"
          required
        >
          <option
            value=""
            disabled
          >
            Selecione um Tutor
          </option>
          <option
            v-for="tutor in tutores"
            :key="tutor.id"
            :value="tutor.id"
          >
            {{ tutor.nome }}
          </option>
        </select>
      </div>
      <button
        type="submit"
        class="btn btn-success mt-2"
      >
        Salvar Pet
      </button>
    </form>
  </div>
</template>

<style scoped>
.pet-form-page {
  max-width: 980px;
}

.pet-form-page form {
  margin-top: 1.25rem;
  background: #fff;
  border: 1px solid #dde4ea;
  border-radius: 12px;
  padding: 1.25rem;
  box-shadow: 0 4px 14px rgb(38 52 66 / 6%);
}

.pet-form-page .col-md-6 {
  margin-bottom: 1rem;
}

.pet-form-page .form-label {
  color: #263442;
  font-weight: 650;
}

.pet-form-page .form-control,
.pet-form-page .form-select {
  min-height: 46px;
  border-radius: 8px;
}

.pet-form-page .btn-success {
  min-width: 150px;
  min-height: 46px;
  font-weight: 700;
  margin-top: 0.25rem !important;
}

@media (max-width: 768px) {
  .pet-form-page .btn-primary,
  .pet-form-page .btn-success {
    width: 100%;
  }
}
</style>
