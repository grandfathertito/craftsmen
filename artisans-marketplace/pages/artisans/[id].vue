<template>
  <v-container>
    <v-row>
      <v-col cols="4">
        <v-card>
          <v-img :src="artisan.image" height="200px"></v-img>
          <v-card-title>{{ artisan.name }}</v-card-title>
          <v-card-subtitle>{{ artisan.category }}</v-card-subtitle>
          <v-card-text>
            <v-rating :model-value="artisan.rating" readonly half-increments></v-rating>
            <div>{{ artisan.location }}</div>
            <v-divider class="my-4"></v-divider>
            <v-btn block color="primary">Contact</v-btn>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="8">
        <h2>Portfolio</h2>
        <v-row>
          <v-col v-for="image in artisan.portfolio" :key="image" cols="4">
            <v-img :src="image" height="150px"></v-img>
          </v-col>
        </v-row>
        <h2 class="mt-4">Reviews</h2>
        <v-list>
          <v-list-item v-for="review in artisan.reviews" :key="review.id">
            <v-list-item-title>{{ review.user }}</v-list-item-title>
            <v-list-item-subtitle>{{ review.comment }}</v-list-item-subtitle>
            <template v-slot:prepend>
              <v-avatar>
                <v-img :src="review.avatar"></v-img>
              </v-avatar>
            </template>
          </v-list-item>
        </v-list>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const artisanId = route.params.id

const artisan = ref({
  id: artisanId,
  name: 'John Doe',
  category: 'Carpenter',
  rating: 4.5,
  location: 'New York',
  image: 'https://randomuser.me/api/portraits/men/1.jpg',
  portfolio: [
    'https://picsum.photos/id/1/200/300',
    'https://picsum.photos/id/2/200/300',
    'https://picsum.photos/id/3/200/300',
  ],
  reviews: [
    { id: 1, user: 'Alice', comment: 'Great work!', avatar: 'https://randomuser.me/api/portraits/women/4.jpg' },
    { id: 2, user: 'Bob', comment: 'Very professional.', avatar: 'https://randomuser.me/api/portraits/men/5.jpg' },
  ]
})
</script>
