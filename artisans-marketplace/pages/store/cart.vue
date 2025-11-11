<template>
  <v-container>
    <h1>Shopping Cart</h1>
    <v-table>
      <thead>
        <tr>
          <th class="text-left">Product</th>
          <th class="text-left">Price</th>
          <th class="text-left">Quantity</th>
          <th class="text-left">Total</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in cartItems" :key="item.id">
          <td>{{ item.name }}</td>
          <td>{{ item.price }}</td>
          <td>{{ item.quantity }}</td>
          <td>{{ item.total }}</td>
        </tr>
      </tbody>
    </v-table>
    <v-divider class="my-4"></v-divider>
    <v-btn color="primary" to="/store/checkout">Proceed to Checkout</v-btn>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const cartItems = ref([
  { id: 1, name: 'Handmade Chair', price: '$150', quantity: 1, total: '$150' },
  { id: 2, name: 'Painted Vase', price: '$75', quantity: 2, total: '$150' },
])
</script>
