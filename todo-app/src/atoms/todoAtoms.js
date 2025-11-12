import { atom } from 'recoil';

// Átomo para armazenar a lista de tarefas
export const todoListState = atom({
  key: 'todoListState',
  default: [],
});

// Átomo para armazenar o filtro atual
export const todoFilterState = atom({
  key: 'todoFilterState',
  default: 'all', // 'all', 'completed', 'pending'
});
