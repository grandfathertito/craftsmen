<template>
  <v-app>
    <v-app-bar app>
      <v-toolbar-title>Artisans Marketplace</v-toolbar-title>
      <v-spacer></v-spacer>
      <NuxtLink to="/artisans">
        <v-btn text>Artisans</v-btn>
      </NuxtLink>
      <NuxtLink to="/store">
        <v-btn text>Store</v-btn>
      </NuxtLink>
      <NuxtLink to="/login">
        <v-btn text>Login</v-btn>
      </NuxtLink>
      <NuxtLink to="/signup">
        <v-btn text>Sign Up</v-btn>
      </NuxtLink>
      <v-menu>
        <template v-slot:activator="{ props }">
          <v-btn v-bind="props" icon>
            <v-icon>mdi-translate</v-icon>
          </v-btn>
        </template>
        <v-list>
          <v-list-item
            v-for="locale in availableLocales"
            :key="locale.code"
            @click="setLocale(locale.code)"
          >
            <v-list-item-title>{{ locale.name }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
      <v-btn icon @click="toggleTheme">
        <v-icon>mdi-brightness-6</v-icon>
      </v-btn>
    </v-app-bar>
    <v-main>
      <v-container>
        <slot />
      </v-container>
    </v-main>
    <v-footer app>
      <v-container>
        <v-row>
          <v-col>
            <span>&copy; {{ new Date().getFullYear() }}</span>
          </v-col>
          <v-col>
            <NuxtLink to="/about">About Us</NuxtLink>
          </v-col>
          <v-col>
            <NuxtLink to="/contact">Contact Us</NuxtLink>
          </v-col>
          <v-col>
            <NuxtLink to="/privacy-policy">Privacy Policy</NuxtLink>
          </v-col>
        </v-row>
      </v-container>
    </v-footer>
  </v-app>
</template>

<script setup>
import { useTheme } from 'vuetify'
import { useI18n } from 'vue-i18n'

const theme = useTheme()
const { locales, setLocale } = useI18n()

const availableLocales = locales.value

function toggleTheme() {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}
</script>
