import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PostList from '../components/PostList.vue'

describe('PostList', () => {
  it('mounts and renders without errors', () => {
    const wrapper = mount(PostList, {
      props: {
        items: [{ id: 1, title: 'Test post' }],
      },
      global: {
        stubs: {
          RouterLink: true,
        },
      },
    })

    expect(wrapper.exists()).toBe(true)
    expect(wrapper.text()).toContain('Test post')
  })
})