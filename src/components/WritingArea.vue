<template>
  <div class="writing-area">
    <textarea v-model="content" placeholder="Write or paste your code here..." />
    <button @click="submitPaste">Submit</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      content: '',
    };
  },
  methods: {
    async submitPaste() {
      if (!this.content.trim()) return;
      // Send the new paste to the backend
      const res = await fetch('https://pastebin.blackcityhenry.workers.dev/api/paste', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: this.content }),
      });
      if (res.ok) {
        this.content = '';
      } else {
        alert('Failed to submit paste');
      }
    },
  },
};
</script>

<style scoped>
.writing-area {
  display: flex;
  flex-direction: column;
  height: 100%;
}

textarea {
  flex: 1;
  font-family: monospace;
  font-size: 1rem;
}

button {
  margin-top: 8px;
}
</style>
