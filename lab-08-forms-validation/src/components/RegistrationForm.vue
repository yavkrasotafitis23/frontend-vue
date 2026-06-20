<script setup lang="ts">
import { reactive, ref, useTemplateRef, watch } from 'vue';

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: null,
  agree: false,
});

const errors = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: '',
  agree: '',
});

const isSubmitting = ref(false);

const dialogRef = useTemplateRef('dialog');

function validate() {
  errors.name = !form.name ? "Введіть ім'я" : '';
 
  if (!form.email) {
    errors.email = 'Введіть email';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Некоректний формат email';
  } else {
    errors.email = '';
  }
 
  if (!form.password) {
    errors.password = 'Введіть пароль';
  } else if (form.password.length < 8) {
    errors.password = 'Пароль має містити щонайменше 8 символів';
  } else {
    errors.password = '';
  }
 
  if (!form.confirmPassword) {
    errors.confirmPassword = 'Підтвердіть пароль';
  } else if (form.confirmPassword !== form.password) {
    errors.confirmPassword = 'Паролі не співпадають';
  } else {
    errors.confirmPassword = '';
  }
 
  if (form.age === null || form.age === '') {
    errors.age = 'Вкажіть вік';
  } else if (Number.isNaN(form.age)) {
    errors.age = 'Введіть число';
  } else if (form.age < 6 || form.age > 100) {
    errors.age = 'Значення має бути від 6 до 100';
  } else {
    errors.age = '';
  }
 
  errors.agree = !form.agree ? 'Потрібно погодитися з умовами' : '';
 
  return Object.values(errors).every((message) => message === '');
}

function handleSubmit() { 
  isSubmitting.value = false;
  const isValid = validate();
  if (!isValid) {
    return;
  }
  isSubmitting.value = true;
  setTimeout(() => {
    isSubmitting.value = false;
    dialogRef.value?.showModal();
    resetForm();
  }, 1500)
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.password = ''
  form.confirmPassword = ''
  form.age = null
  form.agree = false
}

watch(form, () => validate());
</script>

<template>
  <form class="form-card" @submit.prevent="handleSubmit">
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
      <Transition name="error">
        <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
      </Transition>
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
      <Transition name="error">
        <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
      </Transition>
    </div>
 
    <div class="field">
      <label for="password">Пароль</label>
      <input
        id="password"
        v-model="form.password"
        type="password"
        placeholder="Пароль"
        autocomplete="new-password"
      />
      <Transition name="error">
        <span v-if="errors.password" class="error-text">{{ errors.password }}</span>
      </Transition>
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
      <Transition name="error">
        <span v-if="errors.confirmPassword" class="error-text">{{ errors.confirmPassword }}</span>
      </Transition>
    </div>
 
    <div class="field">
      <label for="age">Вік</label>
      <input
        id="age"
        v-model.number="form.age"
        type="number"
        placeholder="Вік"
      />
      <Transition name="error">
        <span v-if="errors.age" class="error-text">{{ errors.age }}</span>
      </Transition>
    </div>
 
    <div class="field field--checkbox">
      <label class="checkbox-label">
        <input id="agree" v-model="form.agree" type="checkbox" />
        <span>Я погоджуюсь з умовами використання</span>
      </label>
      <Transition name="error">
        <span v-if="errors.agree" class="error-text">{{ errors.agree }}</span>
      </Transition>
    </div>
 
    <button type="submit" class="submit-btn" :disabled="isSubmitting">
      {{ isSubmitting ? 'Відправлення...' : 'Зареєструватися' }}
    </button>
  </form>
  <dialog ref="dialog">
    <h3>Success sending</h3>
    <button @click="() => dialogRef?.close()">close</button>
  </dialog>
</template>

<style scoped>
.form-card {
  margin: auto auto;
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

.error-enter-active,
.error-leave-active {
  transition: all 0.2s ease;
  overflow: hidden;
}
 
.error-enter-from,
.error-leave-to {
  opacity: 0;
  transform: translateY(-4px);
  max-height: 0;
}
 
.error-enter-to,
.error-leave-from {
  opacity: 1;
  transform: translateY(0);
  max-height: 2rem;
}
</style>