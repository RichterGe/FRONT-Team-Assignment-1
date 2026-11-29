<script setup lang="ts">
import { computed } from 'vue'
import type { ConferenceSession } from '@/composables/useConferenceData'
import BaseCard from '../../base/BaseCard.vue'
import { RouterLink } from 'vue-router'

const props = defineProps<{
  session: ConferenceSession
  trackName: string
  isBookmarked: boolean
}>()

const emit = defineEmits<{
  toggleBookmark: [sessionId: string]
}>()

const titleId = computed<string>(() => `session-title-${props.session.id}`)
const metaId = computed<string>(() => `session-meta-${props.session.id}`)
const bookmarkLabel = computed<string>(() => `Bookmark "${props.session.title}" for My Programme`)
</script>

<template>
  <BaseCard class="session-card" role="article" :aria-labelledby="titleId">
    <template #header>
      <p :id="metaId" class="session-card__meta">
        {{ session.day }} · {{ session.startTime }}–{{ session.endTime }} · {{ trackName }} ·
        {{ session.level }}
      </p>
      <div class="session-card__title-row">
        <h3 :id="titleId" class="session-card__title">
          <RouterLink
            :to="{ name: 'session-detail', params: { id: session.id } }"
            :aria-describedby="metaId"
            data-session-focus="link"
          >
            {{ session.title }}
          </RouterLink>
        </h3>
        <button
          type="button"
          class="btn-bookmark"
          :class="{ 'is-bookmarked': isBookmarked }"
          :aria-pressed="isBookmarked"
          :aria-label="bookmarkLabel"
          data-session-focus="bookmark"
          @click="emit('toggleBookmark', session.id)"
        >
          <span aria-hidden="true">{{ isBookmarked ? '★' : '☆' }}</span>
        </button>
      </div>
    </template>
    <p class="session-card__abstract">{{ session.abstract }}</p>
  </BaseCard>
</template>

<style scoped>
.session-card {
  border: 1px solid transparent;
  transition: border-color 0.2s ease;
}

.session-card:focus-within {
  border-color: var(--color-focus-ring);
}

.session-card__meta {
  color: var(--color-text-muted);
  font-size: var(--text-metadata);
}

.session-card__title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-8);
  margin-top: var(--space-8);
}

.session-card__title {
  font-size: var(--text-heading-small);
}

.session-card__title a {
  color: var(--color-action-primary);
  text-decoration: none;
}

.session-card__title a:hover {
  color: var(--color-action-primary-hover);
  text-decoration: underline;
}

.session-card__title a:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 3px;
  border-radius: 2px;
}

.session-card__abstract {
  color: var(--color-text-secondary);
}

.btn-bookmark {
  background: transparent;
  color: var(--color-action-primary);
  border: 1px solid var(--color-border);
  width: 2rem;
  height: 2rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1.1rem;
  line-height: 1;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.btn-bookmark:hover {
  border-color: var(--color-action-primary);
  background: var(--color-surface);
}

.btn-bookmark:focus-visible {
  outline: 2px solid var(--color-focus-ring);
  outline-offset: 3px;
}

.btn-bookmark.is-bookmarked {
  background: var(--color-action-primary);
  border-color: var(--color-action-primary);
  color: var(--color-action-primary-text);
}
</style>
