<template>
  <div class="paste-list">
    <ul>
      <li v-for="paste in pastes" :key="paste.id" @click="emitToVmodel(paste)"
        :class="{ selected: paste.id === modelValue.id }">
        {{ paste.name ? paste.name : paste.id }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: {
    modelValue: Object
  },
  data() {
    return {
      pastes: [],
      eventSource: null,
    };
  },
  watch: {
    pastes(newPastes) {
      // If modelValue not set, set default to first paste
      if ((!this.modelValue || this.modelValue === '') && newPastes.length > 0) {
        this.$emit('update:modelValue', newPastes[0]);
      }
    },
  },
  mounted() {
    this.fetchPastes();
    this.setupSSE();
  },
  beforeUnmount() {
    if (this.eventSource) {
      this.eventSource.close();
    }
  },
  methods: {
    fetchPastes() {
      fetch('https://pastebin.blackcityhenry.workers.dev/api/pastes')
        .then(res => res.json())
        .then(data => {
          this.pastes = data;
        });
    },
    setupSSE() {
      this.eventSource = new EventSource('https://pastebin.blackcityhenry.workers.dev/api/events');

      // Remove or comment out the old onmessage—it's not catching named events
      // this.eventSource.onmessage = ...;

      // Add listener for the specific named event
      this.eventSource.addEventListener('pastes-update', (event) => {
        // Log for debugging
        console.log('SSE raw event.data (pastes-update):', event.data);

        if (!event.data || event.data.trim() === '') {
          console.log('Ignoring empty event');
          return;
        }

        try {
          const data = JSON.parse(event.data);
          console.log('Parsed SSE data:', data);

          if (data.type === 'pastes-update') {
            this.pastes = data.pastes; // Updates reactive data, triggers watcher/re-render
            this.$emit('update:modelValue', this.pastes[0]);
          }
        } catch (e) {
          console.error('Failed to parse SSE data:', e, event.data);
        }
      });

      // Optional: Handle single paste events if you want
      this.eventSource.addEventListener('paste-update', (event) => {
        console.log('SSE paste-update:', event.data);
        // e.g., const data = JSON.parse(event.data); this.pastes.unshift(data.paste);
      });

      // Keep these for connection debugging
      this.eventSource.addEventListener('open', () => {
        console.log('SSE connection opened');
      });
      this.eventSource.addEventListener('error', (e) => {
        console.error('SSE error:', e);
        if (this.eventSource.readyState === EventSource.CLOSED) {
          console.log('SSE connection closed');
        }
      });

      // Optional: Fallback for unnamed events (e.g., heartbeats)
      this.eventSource.onmessage = (event) => {
        console.log('Unnamed message (e.g., heartbeat):', event.data); // Should be empty/null
      };
    },
    emitToVmodel(paste) {
      this.$emit('update:modelValue', paste);
    }
  },
};
</script>

<style scoped>
.paste-list ul {
  list-style-type: none;
  padding: 0;
}

.paste-list li {
  cursor: pointer;
  padding: 4px;
}

.paste-list li.selected {
  background-color: #ddd;
}
</style>
