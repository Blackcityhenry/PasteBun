<template>
  <div class="paste">
    <PasteDisplay :paste="paste" />
    <PasteList />
  </div>
</template>

<script>
import PasteDisplay from '@/components/PasteDisplay.vue';
import PasteList from '@/components/PasteList.vue';

export default {
  name: 'Paste',
  components: {
    PasteDisplay,
    PasteList
  },
  data() {
    return {
      pasteId: this.$route.params.id,
      paste: {}
    };
  },
  created() {
    this.fetchPaste();
  },
  methods: {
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
  }
}
</script>
