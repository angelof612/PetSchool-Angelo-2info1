import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/pets',
    },
    {
      path: '/pets',
      name: 'pets',
      component: () => import('../views/PetViews.vue'),
    },
    {
      path: '/pets/novo',
      name: 'addPet',
      component: () => import('../views/AddPetView.vue'),
    },
    {
      path: '/pets/:id',
      name: 'detalhes-pet',
      component: () => import('../views/PetDetailsView.vue'),
    },
    {
      path: '/tutores',
      name: 'tutores',
      component: () => import('../views/TutoresView.vue'),
    },
    {
      path: '/tutores/novo',
      name: 'addTutor',
      component: () => import('../views/AddTutorView.vue'),
    },
    {
      path: '/tutores/:id',
      name: 'detalhes-tutor',
      component: () => import('../views/TutorDetailsView.vue'),
    },
    {
      path: '/fornecedores',
      name: 'fornecedores',
      component: () => import('../views/FornecedoresView.vue'),
    },
    {
      path: '/fornecedores/novo',
      name: 'addFornecedor',
      component: () => import('../views/FornecedorFormView.vue'),
    },
    {
      path: '/fornecedores/:id/editar',
      name: 'editarFornecedor',
      component: () => import('../views/FornecedorFormView.vue'),
    },
  ],
});

export default router;
