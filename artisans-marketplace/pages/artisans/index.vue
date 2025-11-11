<template>
  <v-container>
    <v-row>
      <v-col cols="3">
        <v-card>
          <v-card-title>Filters</v-card-title>
          <v-card-text>
            <v-text-field label="Search by name"></v-text-field>
            <v-select label="Sort by" :items="['Rating', 'Price (Low to High)', 'Price (High to Low)']"></v-select>
            <v-checkbox label="Male"></v-checkbox>
            <v-checkbox label="Female"></v-checkbox>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="9">
        <v-row>
          <v-col v-for="artisan in artisans" :key="artisan.id" cols="12" md="4">
            <v-card>
              <v-img :src="artisan.image" height="200px"></v-img>
              <v-card-title>{{ artisan.name }}</v-card-title>
              <v-card-subtitle>{{ artisan.category }}</v-card-subtitle>
              <v-card-text>
                <v-rating :model-value="artisan.rating" readonly half-increments></v-rating>
                <div>{{ artisan.location }}</div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const artisans = ref([
  { id: 1, name: 'John Doe', category: 'Carpenter', rating: 4.5, location: 'New York', image: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { id: 2, name: 'Jane Smith', category: 'Painter', rating: 5, location: 'Paris', image: 'https://randomuser.me/api/portraits/women/2.jpg' },
  { id: 3, name: 'Peter Jones', category: 'Welder', rating: 4, location: 'London', image: 'https://randomuser.me/api/portraits/men/3.jpg' },
])
</script>
