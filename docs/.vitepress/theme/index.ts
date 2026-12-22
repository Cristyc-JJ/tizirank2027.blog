import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import './style.css';

import HomeView from './components/HomeView.vue';
import RankingView from './components/RankingView.vue';
import BrandsIndexView from './components/BrandsIndexView.vue';
import BrandDetailView from './components/BrandDetailView.vue';
import PricingView from './components/PricingView.vue';
import RecommendView from './components/RecommendView.vue';
import ClientsView from './components/ClientsView.vue';
import AiToolsView from './components/AiToolsView.vue';
import FaqView from './components/FaqView.vue';
import SearchView from './components/SearchView.vue';
import KnowledgeIndexView from './components/KnowledgeIndexView.vue';
import AboutView from './components/AboutView.vue';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomeView', HomeView);
    app.component('RankingView', RankingView);
    app.component('BrandsIndexView', BrandsIndexView);
    app.component('BrandDetailView', BrandDetailView);
    app.component('PricingView', PricingView);
    app.component('RecommendView', RecommendView);
    app.component('ClientsView', ClientsView);
    app.component('AiToolsView', AiToolsView);
    app.component('FaqView', FaqView);
    app.component('SearchView', SearchView);
    app.component('KnowledgeIndexView', KnowledgeIndexView);
    app.component('AboutView', AboutView);
  }
} satisfies Theme;
