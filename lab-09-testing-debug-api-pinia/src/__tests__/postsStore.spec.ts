import { describe, it, expect, vi, beforeEach } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { usePostsStore } from "../stores/postsStore";

describe("usePostsStore", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.restoreAllMocks();
  });

  it("should set isLoading to true while fetching posts", async () => {
    const store = usePostsStore();
    let loadingDuringCall = false;

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        loadingDuringCall = store.isLoading;
        return {
          ok: true,
          status: 200,
          json: async () => [],
        } as Response;
      }),
    );

    await store.fetchItems();

    expect(loadingDuringCall).toBe(true);
  });

  it("should set isLoading to false after the request completes", async () => {
    const store = usePostsStore();

    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          ({
            ok: true,
            status: 200,
            json: async () => [],
          }) as Response,
      ),
    );

    await store.fetchItems();

    expect(store.isLoading).toBe(false);
  });
  
  it("should store the fetched posts in items", async () => {
    const store = usePostsStore();
    const mockPosts = [
      { id: 1, title: "First post", body: "...", userId: 1 },
      { id: 2, title: "Second post", body: "...", userId: 1 },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          ({
            ok: true,
            status: 200,
            json: async () => mockPosts,
          }) as Response,
      ),
    );

    await store.fetchItems();

    expect(store.items).toEqual(mockPosts);
  });

  it("should clear the previous error when a new request succeeds", async () => {
    const store = usePostsStore();
    store.error = "previous error";

    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          ({
            ok: true,
            status: 200,
            json: async () => [],
          }) as Response,
      ),
    );

    await store.fetchItems();

    expect(store.error).toBe("");
  });

  it("should set error message when the API returns a non-ok status", async () => {
    const store = usePostsStore();

    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          ({
            ok: false,
            status: 500,
            json: async () => ({}),
          }) as Response,
      ),
    );

    await store.fetchItems();

    expect(store.error).toBe("Error 500");
  });

  it("should leave items unchanged when the API returns a non-ok status", async () => {
    const store = usePostsStore();
    const existingItems = [
      { id: 1, title: "Old post", body: "...", userId: 1 },
    ];

    store.items = existingItems;

    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          ({
            ok: false,
            status: 500,
            json: async () => ({}),
          }) as Response,
      ),
    );

    await store.fetchItems();

    expect(store.items).toEqual(existingItems);
  });

  it("should set network error message when fetch fails", async () => {
    const store = usePostsStore();

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("Network Error");
      }),
    );

    await store.fetchItems();

    expect(store.error).toBe("Network Error");
  });

  it("should leave items unchanged when fetch fails", async () => {
    const store = usePostsStore();
    const existingItems = [
      { id: 1, title: "Old post", body: "...", userId: 1 },
    ];
    store.items = existingItems;

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => {
        throw new Error("Network Error");
      }),
    );

    await store.fetchItems();

    expect(store.items).toEqual(existingItems);
  });

  it("should return only posts whose title matches the query", () => {
    const store = usePostsStore();
    store.items = [
      { id: 1, title: "test 1", body: "...", userId: 1 },
      { id: 2, title: "test 2", body: "...", userId: 1 },
      { id: 3, title: "Vue", body: "...", userId: 1 },
    ] as any;

    store.query = "test";

    expect(store.filteredItems.map((i: any) => i.title)).toEqual([
      "test 1",
      "test 2",
    ]);
  });

  it("should return all items when query is empty", () => {
    const store = usePostsStore();
    store.items = [
      { id: 1, title: "test 1", body: "...", userId: 1 },
      { id: 2, title: "test 2", body: "...", userId: 1 },
    ] as any;
    store.query = "";

    expect(store.filteredItems).toHaveLength(2);
  });
});
