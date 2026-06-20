import { createRouter, createWebHistory } from "vue-router";
import App from "../App.vue";
import PostDetails from "../components/PostDetails.vue";
import Posts from "../components/Posts.vue";

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "home",
            component: Posts
        },
        {
            path: "/:id",
            name: "post-details",
            component: PostDetails
        }
    ]
})