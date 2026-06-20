import { describe, it, expect, vi, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import { createTestingPinia } from "@pinia/testing";
import Posts from "../components/Posts.vue";
import { usePostsStore } from "../stores/postsStore.ts";

function mountWithStore(storeOverrides = {}) {
  const wrapper = mount(Posts, {
    global: {
      plugins: [
        createTestingPinia({
          createSpy: vi.fn,
          stubActions: true,
          initialState: {
            posts: {
              items: [],
              isLoading: false,
              error: "",
              page: 1,
              limit: 10,
              query: "",
              ...storeOverrides,
            },
          },
        }),
      ],
      stubs: {
        RouterLink: true,
      },
    },
  });

  const store = usePostsStore();
  return { wrapper, store };
}

describe("Posts", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("should display the loading message", () => {
    const { wrapper } = mountWithStore({ isLoading: true });

    expect(wrapper.text()).toContain("Завантаження…");
  });

  it("should not display the post list while loading", () => {
    const { wrapper } = mountWithStore({ isLoading: true });

    expect(wrapper.findComponent({ name: "PostList" }).exists()).toBe(false);
  });

  it("should display the error message", () => {
    const { wrapper } = mountWithStore({
      isLoading: false,
      error: "Error 500",
    });

    expect(wrapper.text()).toContain("Помилка: Error 500");
  });

  it("should not display the post list when there is an error", () => {
    const { wrapper } = mountWithStore({
      isLoading: false,
      error: "Error 500",
    });

    expect(wrapper.findComponent({ name: "PostList" }).exists()).toBe(false);
  });

  it("should display the post list", () => {
    const { wrapper } = mountWithStore({
      isLoading: false,
      error: "",
      items: [
        { id: 1, title: "First post", body: "...", userId: 1 },
        { id: 2, title: "Second post", body: "...", userId: 1 },
      ],
    });

    expect(wrapper.findComponent({ name: "PostList" }).exists()).toBe(true);
  });

  it("should pass filtered items to the post list", () => {
    const { wrapper } = mountWithStore({
      isLoading: false,
      error: "",
      items: [{ id: 1, title: "First post", body: "...", userId: 1 }],
    });

    const postList = wrapper.findComponent({ name: "PostList" });
    expect(postList.props("items")).toHaveLength(1);
  });

  it("should display the empty state message", () => {
    const { wrapper } = mountWithStore({
      isLoading: false,
      error: "",
      items: [],
    });

    expect(wrapper.text()).toContain("Немає даних");
  });

  it("should not display the post list when there are no items", () => {
    const { wrapper } = mountWithStore({
      isLoading: false,
      error: "",
      items: [],
    });

    expect(wrapper.findComponent({ name: "PostList" }).exists()).toBe(false);
  });
});
