import { describe, it, expect, vi, beforeEach } from "vitest";
import { setActivePinia, createPinia } from "pinia";
import { usePostsStore } from "../stores/postsStore";

function delayedResponse(items: any[], delayMs: number) {
  return new Promise<Response>((resolve) => {
    setTimeout(() => {
      resolve({
        ok: true,
        status: 200,
        json: async () => items,
      } as Response);
    }, delayMs);
  });
}

describe("usePostsStore race condition", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.restoreAllMocks();
  });

  it("should keep the items belonging to the page set last by the user", async () => {
    const store = usePostsStore();

    const page1Items = [
      { id: 1, title: "Page 1 post", body: "...", userId: 1 },
    ];
    const page2Items = [
      { id: 2, title: "Page 2 post", body: "...", userId: 1 },
    ];

    vi.stubGlobal(
      "fetch",
      vi.fn((url: string) => {
        if (url.includes("_page=1")) {
          return delayedResponse(page1Items, 50);
        }
        if (url.includes("_page=2")) {
          return delayedResponse(page2Items, 10);
        }
        return delayedResponse([], 0);
      }),
    );

    const firstCall = store.setPage(1);
    const secondCall = store.setPage(2);

    await Promise.all([firstCall, secondCall]);

    expect(store.page).toBe(2);
    expect(store.items).toEqual(page2Items);
  });
});
