<template>
  <nav class="pastebun-header">
    <router-link class="pastebun-header__link" to="/">
      <img class="pastebun-header__logo" src="/pasteBun.png" alt="pasteBun Logo" width="50" height="40">
      <h1 class="pastebun-header__heading" to="/">PasteBun</h1>
    </router-link>
  </nav>
</template>

<script>
export default {
  name: 'PasteBunHeader',

}
</script>

<style lang="scss" scoped>
.pastebun-header {

  &__link {
    display: flex;
    align-items: center;
    padding: 10px 30px;
  }

  &__logo {
    margin-right: 15px;
  }

  &__heading {
    font-family: "Unica One", sans-serif;
    font-weight: 400;
    font-style: normal;
    font-size: 1.75rem;
    margin: 0;
  }
}
</style>
