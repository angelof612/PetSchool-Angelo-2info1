<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter, RouterLink } from 'vue-router';

const API_URL = 'http://localhost:3000';
const route = useRoute();
const router = useRouter();
const editando = computed(() => Boolean(route.params.id));

const fornecedor = ref({
  nome: '',
  razaoSocial: '',
  documento: '',
  telefone: '',
  tipoServico: '',
});

const erros = ref({
  nome: '',
  razaoSocial: '',
  documento: '',
  telefone: '',
  tipoServico: '',
});

const mensagemErro = ref('');
const isSaving = ref(false);
const tiposServico = ['Ração', 'Banho', 'Medicamentos', 'Utensílios', 'Outros'];

function validarCampo(campo) {
  if (!String(fornecedor.value[campo] ?? '').trim()) {
    erros.value[campo] = 'Ops, campo obrigatório. Por favor, preencha-o!';
    return false;
  }

  erros.value[campo] = '';
  return true;
}

function validarFormulario() {
  const nomeValido = validarCampo('nome');
  const razaoValida = validarCampo('razaoSocial');
  const documentoValido = validarCampo('documento');
  const telefoneValido = validarCampo('telefone');
  const tipoValido = validarCampo('tipoServico');

  return (
    nomeValido && razaoValida && documentoValido && telefoneValido && tipoValido
  );
}

async function carregarFornecedor() {
  if (!editando.value) {
    return;
  }

  try {
    const resposta = await fetch(`${API_URL}/fornecedores/${route.params.id}`);

    if (!resposta.ok) {
      throw new Error('Fornecedor não encontrado');
    }

    const dados = await resposta.json();
    fornecedor.value = {
      nome: dados.nome || '',
      razaoSocial: dados.razaoSocial || '',
      documento: dados.documento || '',
      telefone: dados.telefone || '',
      tipoServico: dados.tipoServico || '',
    };
  } catch {
    mensagemErro.value = 'Não foi possível carregar os dados do fornecedor.';
  }
}

async function salvarFornecedor() {
  mensagemErro.value = '';

  if (isSaving.value || !validarFormulario()) {
    return;
  }

  isSaving.value = true;

  const dados = {
    nome: fornecedor.value.nome.trim(),
    razaoSocial: fornecedor.value.razaoSocial.trim(),
    documento: fornecedor.value.documento.trim(),
    telefone: fornecedor.value.telefone.trim(),
    tipoServico: fornecedor.value.tipoServico,
  };

  try {
    const resposta = await fetch(
      editando.value
        ? `${API_URL}/fornecedores/${route.params.id}`
        : `${API_URL}/fornecedores`,
      {
        method: editando.value ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      },
    );

    if (!resposta.ok) {
      throw new Error('Erro ao salvar fornecedor');
    }

    router.push({
      path: '/fornecedores',
      query: {
        mensagem: editando.value
          ? 'Fornecedor atualizado com sucesso!'
          : 'Fornecedor cadastrado com sucesso!',
      },
    });
  } catch {
    mensagemErro.value = editando.value
      ? 'Não foi possível atualizar o fornecedor.'
      : 'Não foi possível cadastrar o fornecedor.';
  } finally {
    isSaving.value = false;
  }
}

onMounted(carregarFornecedor);
</script>

<template>
  <div class="page-shell">
    <header class="page-header mb-4">
      <div>
        <h1>{{ editando ? 'Editar Fornecedor' : 'Cadastrar Fornecedor' }}</h1>
        <p class="text-body-secondary mb-0">Preencha os dados do fornecedor.</p>
      </div>
    </header>

    <div
      v-if="mensagemErro"
      class="alert alert-danger"
      role="alert"
    >
      {{ mensagemErro }}
    </div>

    <div class="card border-0 shadow-sm">
      <div class="card-body p-4 p-lg-5">
        <form
          class="row g-3"
          @submit.prevent="salvarFornecedor"
        >
          <div class="col-12 mb-2">
            <h2 class="section-title mb-3">Dados do Fornecedor</h2>
          </div>

          <div class="col-md-6">
            <label
              for="nome"
              class="form-label fw-semibold"
              >Nome</label
            >
            <input
              id="nome"
              v-model="fornecedor.nome"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': erros.nome }"
              placeholder="Digite o nome do fornecedor ou responsável"
              @blur="validarCampo('nome')"
            />
            <div
              v-if="erros.nome"
              class="text-danger mt-2 small"
            >
              {{ erros.nome }}
            </div>
          </div>

          <div class="col-md-6">
            <label
              for="razaoSocial"
              class="form-label fw-semibold"
              >Razão Social</label
            >
            <input
              id="razaoSocial"
              v-model="fornecedor.razaoSocial"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': erros.razaoSocial }"
              placeholder="Digite a razão social"
              @blur="validarCampo('razaoSocial')"
            />
            <div
              v-if="erros.razaoSocial"
              class="text-danger mt-2 small"
            >
              {{ erros.razaoSocial }}
            </div>
          </div>

          <div class="col-md-6">
            <label
              for="documento"
              class="form-label fw-semibold"
              >CPF ou CNPJ</label
            >
            <input
              id="documento"
              v-model="fornecedor.documento"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': erros.documento }"
              placeholder="Digite apenas números"
              @blur="validarCampo('documento')"
            />
            <div
              v-if="erros.documento"
              class="text-danger mt-2 small"
            >
              {{ erros.documento }}
            </div>
          </div>

          <div class="col-md-6">
            <label
              for="telefone"
              class="form-label fw-semibold"
              >Telefone</label
            >
            <input
              id="telefone"
              v-model="fornecedor.telefone"
              type="tel"
              class="form-control"
              :class="{ 'is-invalid': erros.telefone }"
              placeholder="(47) 99999-0000"
              @blur="validarCampo('telefone')"
            />
            <div
              v-if="erros.telefone"
              class="text-danger mt-2 small"
            >
              {{ erros.telefone }}
            </div>
          </div>

          <div class="col-md-6">
            <label
              for="tipoServico"
              class="form-label fw-semibold"
              >Tipo de Serviço</label
            >
            <select
              id="tipoServico"
              v-model="fornecedor.tipoServico"
              class="form-select"
              :class="{ 'is-invalid': erros.tipoServico }"
              @blur="validarCampo('tipoServico')"
            >
              <option value="">Selecione</option>
              <option
                v-for="tipo in tiposServico"
                :key="tipo"
                :value="tipo"
              >
                {{ tipo }}
              </option>
            </select>
            <div
              v-if="erros.tipoServico"
              class="text-danger mt-2 small"
            >
              {{ erros.tipoServico }}
            </div>
          </div>

          <div class="col-12 d-flex justify-content-end gap-2 mt-4">
            <RouterLink
              class="btn btn-outline-secondary"
              :to="{ name: 'fornecedores' }"
            >
              Cancelar
            </RouterLink>
            <button
              type="submit"
              class="btn btn-primary"
              :disabled="isSaving"
            >
              {{
                isSaving
                  ? 'Salvando...'
                  : editando
                    ? 'Atualizar Fornecedor'
                    : 'Cadastrar Fornecedor'
              }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-shell {
  width: 100%;
}
.page-header h1 {
  margin: 0;
  font-size: clamp(2.2rem, 3vw, 3rem);
  font-weight: 800;
  color: #1d2733;
}
.section-title {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
}
.form-control,
.form-select {
  border-radius: 0.5rem;
  min-height: 46px;
}
.btn {
  min-width: 150px;
}
</style>
