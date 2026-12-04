<template>
  <div class="w-full h-dvh md:h-full md:p-6 bg-transparent flex">
    <!-- ============================================================
         MAIN CHAT CONTAINER
    ============================================================ -->
    <div
      class="flex flex-col w-full h-dvh md:h-full md:max-h-[860px] md:max-w-[780px] bg-white md:border md:border-gray-200 rounded-none md:rounded-3xl overflow-hidden md:shadow-xl relative mx-auto md:my-auto"
      role="application"
      aria-label="Chatbot"
    >
      <!-- Decorative top gradient line (desktop only) -->
      <div
        class="hidden md:block absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-60 pointer-events-none"
      ></div>

      <!-- ============================================================
           HEADER
      ============================================================ -->
      <header class="flex items-center gap-3 px-5 py-4 bg-white border-b border-gray-100">
        <div class="flex items-center gap-3 flex-1 min-w-0">
          <div class="flex flex-col gap-0.5 min-w-0">
            <h1 class="text-[15px] font-semibold tracking-wide text-gray-800 leading-tight">
              Chatbot - AI
            </h1>
          </div>
        </div>

        <!-- Clear conversation button -->
        <button
          id="clear"
          type="button"
          class="flex items-center justify-center w-10 h-10 rounded-xl bg-transparent border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 active:scale-95 transition-all duration-150 shrink-0 cursor-pointer"
          aria-label="Clear conversation"
          title="Clear conversation"
          @click="clearConversation"
        >
          <Trash2 class="w-4 h-4 stroke-2" />
        </button>
      </header>

      <!-- ============================================================
           MESSAGES AREA
      ============================================================ -->
      <div
        id="messages"
        ref="messagesEl"
        class="flex-1 overflow-y-auto px-4 py-4 md:px-6 md:py-6 flex flex-col gap-4 scroll-smooth bg-gray-50/50 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-300"
        role="log"
        aria-live="polite"
        aria-label="Conversation history"
      >
        <!-- ============================================================
             WELCOME SCREEN
        ============================================================ -->
        <div
  v-if="showWelcome"
  id="welcome"
  class="flex flex-col justify-center items-center gap-8 px-1 py-2 text-center animate-[fadeSlideIn_0.4s_ease-out]"
>
  <!-- Hero block -->
  <div class="flex flex-col items-center gap-3.5">
    <div
      class="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_8px_24px_rgba(16,185,129,0.25)] mb-1"
      aria-hidden="true"
    >
      <Bot class="w-[30px] h-[30px] stroke-2" />
    </div>
    <h2 class="text-xl font-semibold text-gray-800 tracking-tight">
      Welcome to our store assistant
    </h2>
    <p class="text-sm text-gray-500 max-w-[420px] leading-relaxed">
      Ask me about products, prices, or recommendations — or pick a suggestion below to get started.
    </p>
  </div>

  <!-- Suggestion cards -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 w-full max-w-[580px]">
    <!-- Suggestion: Product recommendations -->
    <button
      type="button"
      class="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl text-left transition-all duration-150 hover:border-emerald-400 hover:bg-emerald-50/50 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-emerald-500 focus-visible:outline-offset-2 cursor-pointer"
      @click="useSuggestion('Recommend a product that fits my needs.')"
    >
      <Lightbulb class="w-[18px] h-[18px] stroke-2 text-emerald-500 shrink-0 mt-0.5" />
      <div class="flex flex-col gap-1 min-w-0">
        <strong class="text-[13.5px] font-semibold text-gray-800 tracking-tight">
          Get recommendations
        </strong>
        <span class="text-[12.5px] text-gray-500 leading-snug font-normal">
          Find the right product for you
        </span>
      </div>
    </button>

    <!-- Suggestion: Product search -->
    <button
      type="button"
      class="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl text-left transition-all duration-150 hover:border-emerald-400 hover:bg-emerald-50/50 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-emerald-500 focus-visible:outline-offset-2 cursor-pointer"
      @click="useSuggestion('Show me products available in your store.')"
    >
      <PencilLine class="w-[18px] h-[18px] stroke-2 text-emerald-500 shrink-0 mt-0.5" />
      <div class="flex flex-col gap-1 min-w-0">
        <strong class="text-[13.5px] font-semibold text-gray-800 tracking-tight">
          Browse products
        </strong>
        <span class="text-[12.5px] text-gray-500 leading-snug font-normal">
          See what we have in stock
        </span>
      </div>
    </button>

    <!-- Suggestion: Compare products -->
    <button
      type="button"
      class="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl text-left transition-all duration-150 hover:border-emerald-400 hover:bg-emerald-50/50 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-emerald-500 focus-visible:outline-offset-2 cursor-pointer"
      @click="useSuggestion('Compare two products for me.')"
    >
      <Sparkles class="w-[18px] h-[18px] stroke-2 text-emerald-500 shrink-0 mt-0.5" />
      <div class="flex flex-col gap-1 min-w-0">
        <strong class="text-[13.5px] font-semibold text-gray-800 tracking-tight">
          Compare products
        </strong>
        <span class="text-[12.5px] text-gray-500 leading-snug font-normal">
          Weigh features, prices, and value
        </span>
      </div>
    </button>

    <!-- Suggestion: Order & delivery help -->
    <button
      type="button"
      class="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl text-left transition-all duration-150 hover:border-emerald-400 hover:bg-emerald-50/50 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-emerald-500 focus-visible:outline-offset-2 cursor-pointer"
      @click="useSuggestion('Help me with an order, price, or delivery question.')"
    >
      <FileText class="w-[18px] h-[18px] stroke-2 text-emerald-500 shrink-0 mt-0.5" />
      <div class="flex flex-col gap-1 min-w-0">
        <strong class="text-[13.5px] font-semibold text-gray-800 tracking-tight">
          Order &amp; delivery
        </strong>
        <span class="text-[12.5px] text-gray-500 leading-snug font-normal">
          Questions about orders and prices
        </span>
      </div>
    </button>
  </div>
</div>

        <!-- ============================================================
             MESSAGE BUBBLES
        ============================================================ -->
        <div
          v-for="msg in messages"
          :key="msg.id"
          class="flex w-full animate-[fadeSlideIn_0.25s_ease-out]"
          :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
        >
          <div
            class="max-w-[85%] md:max-w-[75%] px-4 py-3 rounded-2xl text-[14.5px] leading-relaxed break-words"
            :class="
              msg.role === 'user'
                ? 'bg-emerald-500 text-white rounded-br-sm shadow-sm whitespace-pre-wrap'
                : 'bg-white border border-gray-200 text-gray-700 rounded-bl-sm shadow-sm'
            "
          >
            <!-- Message text (preserves line breaks) -->
            <p class="whitespace-pre-wrap">{{ msg.text }}</p>

            <!-- ============================================================
                 RECOMMENDED PRODUCTS (shown after typing animation completes)
            ============================================================ -->
            <TransitionGroup
              v-if="msg.role === 'bot' && msg.typingDone && msg.products?.length"
              name="product-list"
              tag="div"
              class="mt-3 pt-3 border-t border-gray-100 flex flex-col gap-2.5"
              @after-enter="scrollToBottom"
            >
              <article
                v-for="(product, idx) in msg.products"
                :key="`${msg.id}-${product.name}-${idx}`"
                class="flex flex-row items-center gap-3 rounded-xl border border-gray-200 bg-gray-50/70 p-2.5 hover:border-emerald-400 hover:bg-white transition-colors"
                :style="{ transitionDelay: `${idx * 80}ms` }"
              >
                <!-- Product image (fully visible, no cropping) -->
                <div
                  class="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-100 flex items-center justify-center p-1"
                >
                  <img
                    :src="product.src"
                    :alt="product.name"
                    loading="lazy"
                    class="max-w-full max-h-full w-full h-full object-contain"
                    @error="($event.target as HTMLImageElement).parentElement?.classList.add('hidden')"
                  />
                </div>

                <!-- Product details (right side) -->
                <div class="min-w-0 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 class="font-semibold text-gray-800 text-[13.5px] leading-snug line-clamp-1">
                      {{ product.name }}
                    </h4>
                    <p class="text-gray-500 text-xs mt-0.5 line-clamp-2 leading-relaxed">
                      {{ product.description }}
                    </p>
                  </div>

                  <div class="mt-2 flex items-center justify-between">
                    <span class="font-bold text-emerald-600 text-sm">
                      {{ formatPrice(product.price) }}
                    </span>
                  </div>
                </div>
              </article>
            </TransitionGroup>
          </div>
        </div>

        <!-- ============================================================
             TYPING INDICATOR (bot is "typing")
        ============================================================ -->
        <div
          v-if="isTyping"
          class="flex justify-start w-full animate-[fadeSlideIn_0.2s_ease-out]"
        >
          <div
            class="flex items-center gap-1.5 px-4 py-3 bg-white border border-gray-200 rounded-2xl rounded-bl-sm shadow-sm"
          >
            <span class="w-2 h-2 rounded-full bg-emerald-400 typing-dot"></span>
            <span class="w-2 h-2 rounded-full bg-emerald-400 typing-dot"></span>
            <span class="w-2 h-2 rounded-full bg-emerald-400 typing-dot"></span>
          </div>
        </div>
      </div>

      <!-- ============================================================
           COMPOSER (message input form)
      ============================================================ -->
      <form
        id="form"
        class="flex items-center gap-2 mx-3 md:mx-4 mb-3 md:mb-4 mt-2 p-1.5 pl-5 bg-white border border-gray-200 rounded-full transition-all duration-150 focus-within:border-emerald-500 focus-within:ring-[3px] focus-within:ring-emerald-500/15"
        autocomplete="off"
        @submit.prevent="sendMessage"
      >
        <input
          id="input"
          v-model="input"
          type="text"
          placeholder="Type your message..."
          autocomplete="off"
          aria-label="Message"
          required
          class="flex-1 min-w-0 py-2.5 bg-transparent text-gray-800 text-[15px] leading-relaxed outline-none placeholder:text-gray-400 disabled:opacity-50"
        />
        <button
          id="send"
          type="submit"
          class="flex items-center justify-center w-10 h-10 min-w-10 p-0 border-none rounded-full bg-emerald-500 text-white shadow-sm transition-all duration-150 hover:bg-emerald-600 hover:shadow-md hover:-translate-y-px active:translate-y-0 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:translate-y-0 cursor-pointer shrink-0"
          aria-label="Send message"
          title="Send"
        >
          <ArrowUp class="w-5 h-5 stroke-[2.5]" />
        </button>
      </form>
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref, reactive, nextTick } from 'vue'
import axios from 'axios'
import {
  Trash2,
  Bot,
  Lightbulb,
  PencilLine,
  Sparkles,
  FileText,
  ArrowUp,
} from 'lucide-vue-next'

/* ============================================================
   TYPES
============================================================ */

/** Roles supported by the chat history sent to the backend. */
type ChatRole = 'user' | 'assistant'

/** A single entry of the conversation history sent to the API. */
interface HistoryItem {
  role: ChatRole
  content: string
}

/** A product recommended by the bot, rendered as a card. */
interface RecommendedProduct {
  name: string
  price: number
  description: string
  src: string
}

/** A message displayed in the chat UI. */
interface ChatMessage {
  id: number
  role: 'user' | 'bot'
  text: string
  products?: RecommendedProduct[]
  /** Set to true once the typewriter animation has finished. */
  typingDone?: boolean
}

/* ============================================================
   ENVIRONMENT
============================================================ */

/**
 * Base URL of the chat backend.
 * Sourced from `.env` via Vite's `import.meta.env`.
 * Falls back to localhost so the app still works in dev without a `.env`.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'

/* ============================================================
   STATE
============================================================ */

/** Current text in the composer input. */
const input = ref('')

/** Whether the welcome screen (suggestions) is visible. */
const showWelcome = ref(true)

/** Reference to the scrollable messages container. */
const messagesEl = ref<HTMLElement | null>(null)

/** Whether the bot is currently "typing" (loading indicator). */
const isTyping = ref(false)

/** All messages currently rendered in the chat. */
const messages = ref<ChatMessage[]>([])

/** Conversation history persisted and sent to the backend. */
const chatHistory = ref<HistoryItem[]>([])

/* ============================================================
   SCROLL HELPERS
============================================================ */

/**
 * Scrolls the messages container to the bottom.
 * Waits for the DOM to update before scrolling.
 */
async function scrollToBottom() {
  await nextTick()
  if (messagesEl.value) {
    messagesEl.value.scrollTop = messagesEl.value.scrollHeight
  }
}

/* ============================================================
   SEND MESSAGE + TYPEWRITER EFFECT
============================================================ */

/**
 * Sends the current input to the backend, then types out the reply
 * character by character and finally reveals recommended products.
 */
async function sendMessage() {
  const text = input.value.trim()

  // Ignore empty messages or sends while the bot is typing.
  if (!text || isTyping.value) return

  // Hide welcome screen once the user starts chatting.
  showWelcome.value = false

  // Append the user's message immediately.
  messages.value.push({ id: Date.now(), role: 'user', text })
  input.value = ''
  await scrollToBottom()

  // Show typing indicator while waiting for the API.
  isTyping.value = true
  await scrollToBottom()

  let fullReply = ''
  let recommendedProducts: RecommendedProduct[] = []

  try {
    // Call the backend using Axios (base URL comes from .env).
    const { data } = await axios.post(`${API_BASE_URL}/chat`, {
      prompt: text,
      history: chatHistory.value,
    })

    fullReply = data.answer ?? ''

    if (!fullReply) {
      throw new Error('Empty "answer" field in API response')
    }

    // Capture recommended products if the API returned any.
    if (Array.isArray(data.recommend_products) && data.recommend_products.length > 0) {
      recommendedProducts = data.recommend_products
    }

    // Persist the exchange so the next request has context.
    chatHistory.value.push(
      { role: 'user', content: text },
      { role: 'assistant', content: fullReply },
    )
  } catch (error) {
    // Axios rejects on non-2xx HTTP statuses, so this covers network + server errors.
    console.error('Error calling /chat:', error)
    fullReply = 'Could not get a response from the server. Please try again.'
  } finally {
    isTyping.value = false
  }

  // Create the bot message with reactive fields so we can mutate them.
  const botMsg = reactive<ChatMessage>({
    id: Date.now() + 1,
    role: 'bot',
    text: '',
    products: recommendedProducts.length ? recommendedProducts : undefined,
    typingDone: false,
  })
  messages.value.push(botMsg)
  await scrollToBottom()

  // Typewriter effect: reveal one character at a time.
  const speed = 6
  for (let i = 0; i < fullReply.length; i++) {
    botMsg.text += fullReply[i]
    await scrollToBottom()
    await new Promise((resolve) => setTimeout(resolve, speed))
  }

  // Reveal product cards only after typing has finished.
  botMsg.typingDone = true
  await scrollToBottom()
}

/* ============================================================
   CLEAR CONVERSATION
============================================================ */

/** Resets the chat state back to the welcome screen. */
function clearConversation() {
  messages.value = []
  showWelcome.value = true
  input.value = ''
  isTyping.value = false
  chatHistory.value = []
}

/* ============================================================
   SUGGESTIONS
============================================================ */

/** Fills the input with the given suggested prompt. */
function useSuggestion(prompt: string) {
  input.value = prompt
  sendMessage();
}

/* ============================================================
   FORMATTERS
============================================================ */

/**
 * Formats a numeric price into a localized currency string.
 * Returns a fallback label when the value is invalid.
 */
function formatPrice(
  value: number | string,
  locale = 'pt-MZ',
  currency = 'MZN',
): string {
  const num = typeof value === 'string' ? Number(value.replace(',', '.')) : value

  if (typeof num !== 'number' || Number.isNaN(num) || !Number.isFinite(num)) {
    return 'Price unavailable'
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num)
}
</script>


<style scoped>
/* ============================================================
   TYPING INDICATOR ANIMATION (three bouncing dots)
============================================================ */
@keyframes typingBounce {
  0%,
  80%,
  100% {
    transform: translateY(0);
    opacity: 0.4;
  }
  40% {
    transform: translateY(-6px);
    opacity: 1;
  }
}

.typing-dot {
  display: inline-block;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
  background-color: #34d399; /* emerald-400 */
  animation: typingBounce 1.2s ease-in-out infinite;
}

.typing-dot:nth-child(1) {
  animation-delay: 0s;
}
.typing-dot:nth-child(2) {
  animation-delay: 0.15s;
}
.typing-dot:nth-child(3) {
  animation-delay: 0.3s;
}

/* ============================================================
   ENTRANCE ANIMATION
============================================================ */
@keyframes fadeSlideIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
