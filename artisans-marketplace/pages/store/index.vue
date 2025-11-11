<template>
  <v-container>
    <h1>Store</h1>
    <v-row>
      <v-col v-for="product in products" :key="product.id" cols="12" sm="6" md="4">
        <v-card>
          <v-img :src="product.image" height="200px"></v-img>
          <v-card-title>{{ product.name }}</v-card-title>
          <v-card-subtitle>{{ product.price }}</v-card-subtitle>
          <v-card-actions>
            <v-btn color="primary">Add to Cart</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const products = ref([
  { id: 1, name: 'Handmade Chair', price: '$150', image: 'https://picsum.photos/id/20/400/300' },
  { id: 2, name: 'Painted Vase', price: '$75', image: 'https://picsum.photos/id/21/400/300' },
  { id: 3, name: 'Welded Sculpture', price: '$300', image: 'https://picsum.photos/id/22/400/300' },
])
</script>
