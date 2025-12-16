<template>
  <div class="sign-in">
    <div class="sign-in-wrapper">
      <form @submit.prevent="signIn" action="submit" autocomplete="off">
        <h1>Kirish</h1>
        <span>Bo‘sh maydonlarni to‘ldiring</span>
        <Input
          label="Login"
          v-model="form.username"
          class="big mb-32"
          placeholder="Loginingizni kiriting"
        ></Input>
        <Input
          label="Parol"
          v-model="form.password"
          class="big mb-32"
          placeholder="Parolingizni kiriting"
          after-icon="eye"
          type="password"
        ></Input>
        <Button type="submit" class="big">Kirish</Button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import Input from "@/components/g/Input";
import Button from "@/components/g/Button";
import { useAuthSignIn } from "@/store/auth/sign-in";
import { useRouter } from "vue-router";

const form = ref({
  username: null,
  password: null,
});

const roleRedirectUrl = ref({
  ADMIN: "/cabinet/admin/users",
  CLIENT: "/user/profile",
});

const router = useRouter();
const signInStore = useAuthSignIn();

const signIn = async () => {
  try {
    const role = await signInStore.SignIn({ ...form.value });
    console.log(role, roleRedirectUrl.value[role]);
    if (role) {
      await router.push(roleRedirectUrl.value[role]);
    }
  } catch (e) {
    alert(
      `Foydalanuvchi topilmadi. Iltimos login va parolni tekshirib qayta kiriting! \nAgar tizimga kira olmayotgan bo'lsangiz tizim adminlariga murojaat qilishingizni so'raymiz!`
    );
    console.error(e);
  }
};

onMounted(() => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("me");
});
</script>
