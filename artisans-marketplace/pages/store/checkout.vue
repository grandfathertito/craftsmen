<template>
  <v-container>
    <h1>Checkout</h1>
    <v-row>
      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>Shipping Information</v-card-title>
          <v-card-text>
            <v-form>
              <v-text-field label="Full Name"></v-text-field>
              <v-text-field label="Address"></v-text-field>
              <v-text-field label="City"></v-text-field>
              <v-text-field label="Country"></v-text-field>
            </v-form>
          </v-card-text>
        </v-card>
        <v-card class="mt-4">
          <v-card-title>Payment Information</v-card-title>
          <v-card-text>
            <v-form>
              <v-text-field label="Card Number"></v-text-field>
              <v-text-field label="Expiry Date"></v-text-field>
              <v-text-field label="CVV"></v-text-field>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>Order Summary</v-card-title>
          <v-card-text>
            <p>Subtotal: $300</p>
            <p>Shipping: $20</p>
            <p>Total: $320</p>
            <v-btn color="primary" block>Place Order</v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
</script>
