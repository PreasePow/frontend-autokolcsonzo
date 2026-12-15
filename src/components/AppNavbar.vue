<template>
  <nav class="navbar navbar-expand navbar-dark site-navbar">
    <div class="container">
      <RouterLink class="navbar-brand fw-semibold" to="/">Autókölcsönző</RouterLink>
      <div class="navbar-nav ms-auto flex-row gap-2 gap-sm-4">
        <RouterLink class="nav-link" active-class="active" to="/">Kezdőlap</RouterLink>
        <RouterLink class="nav-link" active-class="active" to="/cars">Autók</RouterLink>
      </div>
    </div>
  </nav>
</template>
