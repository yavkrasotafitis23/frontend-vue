import { defineStore } from "pinia"

const API = 'https://jsonplaceholder.typicode.com';

export const usePostsStore = defineStore('posts', {
  state: () => ({
    items: [] as any,
    isLoading: true,
    error: '',
    page: 1,
    limit: 10,
    query: '',
  }),

  getters: {
    filteredItems(state) {
      if (!state.query) return state.items;
      const q = state.query.toLowerCase();
      return state.items.filter((post: any) => post.title.toLowerCase().includes(q));
    },

    hasItems(state) {
      return state.items.length > 0;
    },

    hasNextPage(state) {
      return state.page < 10;
    },

    hasPrevPage(state) {
      return state.page > 1;
    }
  },

  actions: {
    async fetchItems() {
      this.isLoading = true;
      this.error = '';

      try {
        const params = new URLSearchParams({
          _page: String(this.page),
          _limit: String(this.limit),
        });
        
        const res = await fetch(`${API}/posts?${params.toString()}`);

        if (!res.ok) {
          throw new Error(`Error ${res.status}`);
        }

        const data = await res.json();

        this.items = data;
        this.error = '';
      } catch (e) {
        if (e instanceof Error) this.error = e.message;
      } finally {
        this.isLoading = false;
      }
    },

    setQuery(value: string) {
      this.query = value;
      return this.fetchItems();
    },

    setPage(value: number) {
      this.page = value;
      return this.fetchItems();
    },

    nextPage() {
      if (!this.hasNextPage) return Promise.resolve();
      return this.setPage(this.page + 1);
    },

    prevPage() {
      if (!this.hasPrevPage) return Promise.resolve();
      return this.setPage(this.page - 1);
    },
  },
});