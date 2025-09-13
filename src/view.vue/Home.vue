<template>
  <div class="home">
    <WritingArea />
    <PasteList v-model="selectedPaste" />
    <PasteDisplay :paste="selectedPaste" />
  </div>
</template>

<script>
import PasteDisplay from '@/components/PasteDisplay.vue';
import PasteList from '@/components/PasteList.vue';
import WritingArea from '@/components/WritingArea.vue';

export default {
  name: 'Home',
  components: {
    WritingArea,
    PasteList,
    PasteDisplay,
  },
  data() {
    return {
      selectedPaste: {}
    }
  }
}
</script>

<style lang="scss" scoped></style>
