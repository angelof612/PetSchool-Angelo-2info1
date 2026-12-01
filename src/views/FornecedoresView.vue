<script setup>
import { onMounted, ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const API_URL = 'http://localhost:3000';
const route = useRoute();
const fornecedores = ref([]);
const mensagemSucesso = ref('');
const mensagemErro = ref('');

async function carregarFornecedores() {
  mensagemErro.value = '';

  try {
    const resposta = await fetch(`${API_URL}/fornecedores`);

    if (!resposta.ok) {
      throw new Error('Erro ao carregar fornecedores');
    }

    fornecedores.value = await resposta.json();
  } catch (erro) {
    mensagemErro.value = 'Não foi possível carregar os fornecedores.';
  }
}

async function excluirFornecedor(fornecedor) {
  const confirmou = window.confirm('Deseja realmente excluir este fornecedor?');

  if (!confirmou) {
    return;
  }

  mensagemErro.value = '';
  mensagemSucesso.value = '';

  try {
    const resposta = await fetch(`${API_URL}/fornecedores/${fornecedor.id}`, {
      method: 'DELETE',
    });

    if (!resposta.ok) {
      throw new Error('Erro ao excluir fornecedor');
    }

    mensagemSucesso.value = 'Fornecedor excluído com sucesso!';
    await carregarFornecedores();
  } catch (erro) {
    mensagemErro.value = 'Não foi possível excluir o fornecedor.';
  }
}

onMounted(() => {
  mensagemSucesso.value = route.query.mensagem
    ? String(route.query.mensagem)
    : '';
  carregarFornecedores();
});
</script>

<template>
  <div class="page-shell">
    <header class="page-header">
      <div>
        <h1>Listagem de Fornecedores</h1>
        <p>Consulte os fornecedores cadastrados para o PetSchool.</p>
      </div>

      <RouterLink
        class="btn btn-primary add-btn"
        :to="{ name: 'addFornecedor' }"
      >
        + Cadastrar Fornecedor
      </RouterLink>
    </header>

    <div
      v-if="mensagemSucesso"
      class="alert alert-success"
      role="alert"
    >
      {{ mensagemSucesso }}
    </div>

    <div
      v-if="mensagemErro"
      class="alert alert-danger"
      role="alert"
    >
      {{ mensagemErro }}
    </div>

    <div class="table-wrap">
      <table class="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Razão Social</th>
            <th>CPF ou CNPJ</th>
            <th>Telefone</th>
            <th>Tipo de Serviço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="fornecedor in fornecedores"
            :key="fornecedor.id"
          >
            <td>{{ fornecedor.nome }}</td>
            <td>{{ fornecedor.razaoSocial }}</td>
            <td>{{ fornecedor.documento }}</td>
            <td>{{ fornecedor.telefone }}</td>
            <td>{{ fornecedor.tipoServico }}</td>
            <td>
              <div class="action-group">
                <RouterLink
                  class="btn btn-sm btn-outline-primary action-btn"
                  :to="`/fornecedores/${fornecedor.id}/editar`"
                >
                  Editar
                </RouterLink>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-danger action-btn"
                  @click="excluirFornecedor(fornecedor)"
                >
                  Excluir
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="fornecedores.length === 0">
            <td
              colspan="6"
              class="text-center text-body-secondary py-4"
            >
              Nenhum fornecedor cadastrado.
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="footer-text">
      Exibindo {{ fornecedores.length }} fornecedores
    </div>
  </div>
</template>

<style scoped>
.page-shell {
  width: 100%;
}
.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.page-header h1 {
  margin: 0;
  font-size: clamp(2.2rem, 3vw, 3rem);
  font-weight: 800;
  color: #1d2733;
}
.page-header p {
  margin: 0.4rem 0 0;
  color: #5f6b7a;
  font-size: 1.1rem;
}
.add-btn {
  min-width: 210px;
  min-height: 48px;
  border-radius: 8px;
  font-weight: 700;
}
.table-wrap {
  width: 100%;
  overflow-x: auto;
  background: #fff;
  border: 1px solid #dde3ea;
  border-radius: 10px;
}
.table {
  min-width: 900px;
}
.table thead th {
  background: #edf0f3;
  color: #1e2a37;
  font-weight: 700;
  border-bottom: 1px solid #dde3ea;
  padding: 0.9rem 0.8rem;
}
.table tbody td {
  padding: 0.9rem 0.8rem;
  vertical-align: middle;
  color: #1f2937;
}
.action-group {
  display: flex;
  gap: 0.6rem;
  align-items: center;
}
.action-btn {
  min-width: 80px;
  border-radius: 7px;
  font-weight: 600;
}
.footer-text {
  margin-top: 1rem;
  color: #5f6b7a;
}
@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
  }
  .add-btn {
    width: 100%;
  }
}
</style>
