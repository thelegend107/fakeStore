import { createRouter, createWebHistory } from 'vue-router'

import HomeApp from '@/HomeApp.vue'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            component: HomeApp,
            children: [
                { path: '/', name: 'home', component: HomeView },
                { path: '/shop/:categoryId?', name: 'shop', component: () => import('@/views/ShopView.vue') },
                { path: '/shop/product/:productId?', name: 'product', component: () => import('@/views/ProductView.vue') },
                { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue') },
                { path: '/account', component: () => import('@/views/AccountView.vue'), children: [
                    {path: '/account', name: 'account', component: () => import('@/components/AccountInfo.vue') },
                    {path: '/account/addresses', name: 'account-addresses', component: () => import('@/components/AccountAddresses.vue') },
                    {path: '/account/orders', name: 'account-orders', component: () => import('@/components/AccountOrders.vue') },
                ]},
                { path: '/guestorder/:email/:orderId', name: 'guest-order', component: () => import('@/views/GuestOrderView.vue') },
                { path: '/checkout', name: 'checkout', component: () => import('@/views/CheckoutView.vue') },
                { path: '/account/login', name: 'login', component: () => import('@/views/LoginView.vue') }, 
                { path: '/account/register', name: 'register', component: () => import('@/views/RegisterView.vue') },
                { path: '/account/confirmed', name: 'confirmed', component: () => import('@/components/AccountMessage.vue') },
                { path: "/:catchAll(.*)", name: "NotFound", component: () => import('@/views/ErrorView.vue')}
            ]
        },
    ]
})

export default router
