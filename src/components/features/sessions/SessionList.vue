<script setup lang="ts">
import { ref } from 'vue'
import type { ConferenceSession, ConferenceTrack } from '@/composables/useConferenceData'
import SessionCard from './SessionCard.vue'

type FocusSlot = 'link' | 'bookmark'

const FIRST_INDEX = 0
const INDEX_STEP = 1
const NOT_FOUND_INDEX = -1
const LIST_HINT_ID = 'session-list-keyboard-hint'

const props = defineProps<{
  sessions: ConferenceSession[]
  tracks: ConferenceTrack[]
  bookmarkedIds: string[]
}>()

const emit = defineEmits<{
  toggleBookmark: [sessionId: string]
}>()

const listRef = ref<HTMLUListElement | null>(null)

function trackName(trackId: string): string {
  return props.tracks.find((track) => track.id === trackId)?.name ?? trackId
}

function isBookmarked(sessionId: string): boolean {
  return props.bookmarkedIds.includes(sessionId)
}

function focusCardSlot(item: HTMLLIElement | undefined, slot: FocusSlot): void {
  if (!item) return
  const target =
    item.querySelector<HTMLElement>(`[data-session-focus="${slot}"]`) ??
    item.querySelector<HTMLElement>('[data-session-focus="link"]')
  target?.focus()
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  if (!(event.target instanceof HTMLElement) || !listRef.value) return

  const currentItem = event.target.closest<HTMLLIElement>('li[data-session-item]')
  if (!currentItem) return

  const items = Array.from(listRef.value.querySelectorAll<HTMLLIElement>('li[data-session-item]'))
  const currentIndex = items.indexOf(currentItem)
  if (currentIndex === NOT_FOUND_INDEX) return

  const currentSlot: FocusSlot = event.target.matches('[data-session-focus="bookmark"]')
    ? 'bookmark'
    : 'link'

  switch (event.key) {
    case 'ArrowDown': {
      event.preventDefault()
      const nextIndex = Math.min(currentIndex + INDEX_STEP, items.length - INDEX_STEP)
      focusCardSlot(items[nextIndex], currentSlot)
      break
    }
    case 'ArrowUp': {
      event.preventDefault()
      const prevIndex = Math.max(currentIndex - INDEX_STEP, FIRST_INDEX)
      focusCardSlot(items[prevIndex], currentSlot)
      break
    }
    case 'Home': {
      event.preventDefault()
      focusCardSlot(items[FIRST_INDEX], currentSlot)
      break
    }
    case 'End': {
      event.preventDefault()
      focusCardSlot(items[items.length - INDEX_STEP], currentSlot)
      break
    }
    case 'ArrowRight': {
      if (currentSlot === 'link') {
        event.preventDefault()
        focusCardSlot(currentItem, 'bookmark')
      }
      break
    }
    case 'ArrowLeft': {
      if (currentSlot === 'bookmark') {
        event.preventDefault()
        focusCardSlot(currentItem, 'link')
      }
      break
    }
    default:
      break
  }
}
</script>

<template>
  <div class="session-list-container">
    <p :id="LIST_HINT_ID" class="session-list__hint">
      Keyboard: Use Up/Down arrows (or Home/End) to jump between sessions, Left/Right to switch
      between title link and bookmark.
    </p>
    <ul
      ref="listRef"
      class="session-list"
      aria-label="Conference sessions"
      :aria-describedby="LIST_HINT_ID"
      @keydown="handleKeydown"
    >
      <li v-for="session in sessions" :key="session.id" data-session-item>
        <SessionCard
          :session="session"
          :track-name="trackName(session.trackId)"
          :is-bookmarked="isBookmarked(session.id)"
          @toggle-bookmark="emit('toggleBookmark', $event)"
        />
      </li>
    </ul>
  </div>
</template>

<style scoped>
.session-list__hint {
  margin-bottom: var(--space-16);
  color: var(--color-text-secondary);
  font-size: var(--text-label);
}

.session-list {
  display: grid;
  gap: var(--space-16);
  padding: 0;
  list-style: none;
}
</style>
