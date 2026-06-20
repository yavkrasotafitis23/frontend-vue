import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AboutView from "../views/AboutView.vue";
import CatalogView from "../views/CatalogView.vue";
import ProductDetailsView from "../views/ProductDetailsView.vue";
import ProfileView from "../views/ProfileView.vue";
import ProfileInfoView from "../views/ProfileInfoView.vue";
import ProfileSettingView from "../views/ProfileSettingView.vue";
import ErrorView from "../views/ErrorView.vue";

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "home",
            component: HomeView
        },
        {
            path: "/about",
            name: "about",
            component: AboutView
        },
        {
            path: "/catalog",
            name: "catalog",
            component: CatalogView
        },
        {
            path: "/catalog/:id",
            name: "product-details",
            component: ProductDetailsView
        }, 
        {
            path: "/profile",
            name: "profile",
            component: ProfileView,
            children: [
                {
                    path: "info",
                    name: "info",
                    component: ProfileInfoView
                },
                {
                    path: "settings",
                    name: "settings",
                    component: ProfileSettingView
                }
            ]
        },
        {
            path: "/:pathMatch(.*)*",
            component: ErrorView
        }
    ]
})