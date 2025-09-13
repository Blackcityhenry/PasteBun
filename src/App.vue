<template>
  <PasteBunHeader />
  <router-view></router-view>
</template>

<script>
import PasteBunHeader from './components/PasteBunHeader.vue';

export default {
  components: {
    PasteBunHeader
  },
  data() {
    return {
    };
  },
  methods: {
  }
}

</script>

<style>
#app {
  min-height: 100dvh;
}
</style>
