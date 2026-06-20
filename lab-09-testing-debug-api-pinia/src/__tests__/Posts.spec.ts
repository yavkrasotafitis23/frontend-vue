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

  it("should call setQuery with the typed value", async () => {
    const { wrapper, store } = mountWithStore();

    const input = wrapper.find("input");
    await input.setValue("vue");

    expect(store.setQuery).toHaveBeenCalledWith("vue");
  });

  it("should call nextPage on the store", async () => {
    const { wrapper, store } = mountWithStore({
      page: 1,
      items: [{ id: 1, title: "test", body: "...", userId: 1 }],
    });

    const buttons = wrapper.findAll("button");
    const nextButton = buttons.find((b) => b.text().includes("Наступна"));

    await nextButton?.trigger("click");

    expect(store.nextPage).toHaveBeenCalledTimes(1);
  });

  it("should not call nextPage when the button is disabled on the last page", async () => {
    const { wrapper, store } = mountWithStore({
      page: 10,
      items: [{ id: 1, title: "test", body: "...", userId: 1 }],
    });

    const buttons = wrapper.findAll("button");
    const nextButton = buttons.find((b) => b.text().includes("Наступна"));

    await nextButton?.trigger("click");

    expect(store.nextPage).not.toHaveBeenCalled();
  });

  it("should call prevPage on the store", async () => {
    const { wrapper, store } = mountWithStore({
      page: 2,
      items: [{ id: 1, title: "test", body: "...", userId: 1 }],
    });

    const buttons = wrapper.findAll("button");
    const prevButton = buttons.find((b) => b.text().includes("Попередня"));

    await prevButton?.trigger("click");

    expect(store.prevPage).toHaveBeenCalledTimes(1);
  });
  it("should not call prevPage when the button is disabled on the first page", async () => {
    const { wrapper, store } = mountWithStore({
      page: 1,
      items: [{ id: 1, title: "test", body: "...", userId: 1 }],
    });

    const buttons = wrapper.findAll("button");
    const prevButton = buttons.find((b) => b.text().includes("Попередня"));

    await prevButton?.trigger("click");

    expect(store.prevPage).not.toHaveBeenCalled();
  });
});
