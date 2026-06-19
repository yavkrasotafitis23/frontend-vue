<script setup lang="ts">
import { reactive } from 'vue';

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: null,
  agree: false,
})
</script>

<template>
  <form class="form-card" @submit.prevent="() => console.log(form)">
    <h1 class="form-title">Реєстрація</h1>

    <div class="field">
      <label for="name">Ім'я</label>
      <input
        id="name"
        v-model.trim="form.name"
        type="text"
        placeholder="Ваше ім'я"
        autocomplete="name"
      />
    </div>
 
    <div class="field">
      <label for="email">Email</label>
      <input
        id="email"
        v-model.trim="form.email"
        type="email"
        placeholder="name@example.com"
        autocomplete="email"
      />
    </div>
 
    <div class="field">
      <label for="password">Пароль</label>
      <input
        id="password"
        v-model="form.password"
        type="password"
        placeholder="Мінімум 6 символів"
        autocomplete="new-password"
      />
    </div>
 
    <div class="field">
      <label for="confirmPassword">Підтвердження пароля</label>
      <input
        id="confirmPassword"
        v-model="form.confirmPassword"
        type="password"
        placeholder="Повторіть пароль"
        autocomplete="new-password"
      />
    </div>
 
    <div class="field">
      <label for="age">Вік</label>
      <input
        id="age"
        v-model.number="form.age"
        type="number"
        placeholder="Вік"
      />
    </div>
 
    <div class="field field--checkbox">
      <label class="checkbox-label">
        <input id="agree" v-model="form.agree" type="checkbox" />
        <span>Я погоджуюсь з умовами використання</span>
      </label>
    </div>
 
    <button type="submit" class="submit-btn">
      Зареєструватися
    </button>
  </form>
</template>

<style scoped>
.form-card {
  margin: 0 auto;
  width: 100%;
  max-width: 420px;
  border-radius: 16px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.6);
}
 
.form-title {
  margin: 0 0 4px;
  font-size: 1.5rem;
  font-weight: 700;
  text-align: center;
}
 
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
 
label {
  font-size: 0.85rem;
}

input {
  background: #0f172a;
  border: none;
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 0.95rem;
  outline: none;
}

</style>