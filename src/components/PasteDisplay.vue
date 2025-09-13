<template>
  <div class="paste-display" v-if="paste">
    <pre><code ref="codeBlock" :class="paste.language ? `language-${paste.language}` : ''">{{ paste.content }}</code>
    </pre>
  </div>
</template>

<script>
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css';

export default {
  props: ['paste'],
  data() {
    return {
      eventSource: null,
    };
  },
  mounted() {
    //this.fetchPaste();
    //this.setupSSE();
  },
  beforeUnmount() {
    if (this.eventSource) {
      this.eventSource.close();
    }
  },
  updated() {
    this.renderHljs();
  },
  methods: {
    renderHljs() {
      this.$nextTick(() => {
        const codeBlock = this.$refs.codeBlock;
        if (codeBlock) {
          // remove highlighted attribute and classes
          delete codeBlock.dataset.highlighted;
          codeBlock.className = '';

          // Clear previous highlight by resetting innerText (or textContent)
          const text = codeBlock.textContent;
          codeBlock.innerHTML = ''; // clear previous markup
          codeBlock.textContent = text; // reset raw text

          hljs.highlightElement(codeBlock);
        }
      });
    },
    fetchPaste() {
      if (!this.pasteId) {
        this.paste = null;
        return;
      }
      fetch(`https://pastebin.blackcityhenry.workers.dev/api/paste/${this.pasteId}`)
        .then(res => res.json())
        .then(data => {
          this.paste = data;
          this.$nextTick(() => {
            if (this.$refs.codeBlock) {
              hljs.highlightElement(this.$refs.codeBlock);
            }
          });
        });
    },
    setupSSE() {
      this.eventSource = new EventSource('https://pastebin.blackcityhenry.workers.dev/api/events');
      this.eventSource.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'paste-update' && data.paste.id === this.pasteId) {
          this.paste = data.paste;
          this.$nextTick(() => {
            if (this.$refs.codeBlock) {
              hljs.highlightElement(this.$refs.codeBlock);
            }
          });
        }
      };
    },
  },
};
</script>

<style scoped>
.paste-display {
  padding: 16px;
  overflow: auto;
  height: 100%;
}

pre {
  background: #f6f8fa;
  border-radius: 6px;
  padding: 12px;
}
</style>
