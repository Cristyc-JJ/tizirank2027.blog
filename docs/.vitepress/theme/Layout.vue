<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { computed } from 'vue';
import ArticlePromoCard from './components/ArticlePromoCard.vue';

const { Layout } = DefaultTheme;
const { page } = useData();

const showPromo = computed(() => {
  const rel = page.value.relativePath || '';
  if (rel.startsWith('knowledge/') && rel !== 'knowledge/index.md') return true;
  if (['tizi-tuijian/index.md', '2026-review/index.md', '2027-guide/index.md'].includes(rel)) return true;
  return false;
});
</script>

<template>
  <Layout>
    <template #doc-footer-before>
      <ArticlePromoCard v-if="showPromo" />
    </template>
  </Layout>
</template>
