<template>
  <div class="page-header flex gap-12 items-center mb-16">
    <div class="title">
      <h1 class="white">Yangi foydalanuvchi yaratish</h1>
    </div>
  </div>
  <div class="page-body bg-white pa-24 radius-12">
    <div class="flex gap-24 mb-24">
      <div class="col-7">
        <Select
          required
          label="Rol"
          placeholder="Rol tanlang"
          v-model="form.role"
          :options="roleList"
          option="name"
          value="uid"
        ></Select>
      </div>
      <div class="col-7">
        <Input
          :required="!!validation['full_name']"
          v-model="form.full_name"
          label="F.I.O"
          placeholder="F.I.O ni kiriting"
        >
        </Input>
      </div>
      <div class="col-7">
        <InputMask
          :required="!!validation['phone']"
          v-model="form.phone"
          label="Telefon raqami"
          placeholder="+998 "
        ></InputMask>
      </div>
      <div class="col-7">
        <Input
          :required="!!validation['username']"
          v-model="form.username"
          label="Foydalanuvchi nomi"
          placeholder="Foydalanuvchi nomini kiriting"
        >
        </Input>
      </div>
      <div class="col-7">
        <Input
          :required="!!validation['password']"
          v-model="form.password"
          label="Parol"
          type="password"
          after-icon="eye"
          placeholder="Parolni kiriting"
        >
        </Input>
      </div>
      <div class="col-7">
        <Input
          :required="!!validation['email']"
          v-model="form.email"
          label="Email"
          type="email"
          placeholder="Email kiriting"
        >
        </Input>
      </div>
    </div>
    <div class="flex gap-8 content-end">
      <Button @click="create" class="main px-24">Yaratish</Button>
      <Button @click="router.push('/cabinet/admin/users')">Bekor qilish</Button>
    </div>
  </div>
</template>

<script setup>
import Button from "@/components/g/Button";
import Input from "@/components/g/Input";
import InputMask from "@/components/g/InputMask";
import Select from "@/components/g/Select";
import { ref, computed } from "vue";
import { useRouter } from "vue-router";

import { useAdminUserStore } from "@/store/admin/users";

const userStore = useAdminUserStore();

const roleList = ref([
  {
    uid: "ADMIN",
    name: "Admin",
  },
  {
    uid: "EMPLOYEE",
    name: "Xodim",
  },
]);
const requiredFields = ref({
  ADMIN: {
    role: {
      title: "Rol",
    },
    username: {
      title: "Foydalanuvchi nomi",
    },
    password: {
      title: "Parol",
    },
    full_name: {
      title: "F.I.O",
    },
    phone: {
      title: "Telefon raqami",
    },
  },
  EMPLOYEE: {
    role: {
      title: "Rol",
    },
    username: {
      title: "Foydalanuvchi nomi",
    },
    password: {
      title: "Parol",
    },
    full_name: {
      title: "F.I.O",
    },
    phone: {
      title: "Telefon raqami",
    },
  },
});
const router = useRouter();
const form = ref({
  username: null,
  password: null,
  role: null,
  full_name: null,
  phone: "+998 ",
  email: null,
});
const creating = ref(false);

const validation = computed(() => {
  if (form.value.role) {
    return requiredFields.value[form.value.role];
  }

  return {
    role: {
      title: "Rol",
    },
  };
});

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const create = async () => {
  const notValidated = validate();
  if (notValidated) {
    alert(`To'ldirishi kerak bo'lgan maydonlar: \n${notValidated}`);
    return;
  }

  if (creating.value) {
    alert("Ma'lumotlar yuklanmoqda. Iltimos kuting!");
    return;
  }

  Object.keys(form.value).forEach((k) => {
    form.value[k] = k.includes("_id")
      ? form.value[k]
        ? +form.value[k]
        : null
      : form.value[k];
  });

  creating.value = true;

  try {
    await userStore.create({ ...form.value });
    router.push("/cabinet/admin/users");
  } catch (e) {
    alert(e);
    console.error(e);
  }

  creating.value = false;
};

const validate = () => {
  let notValidated = [];
  Object.keys(form.value).forEach((k) => {
    !!validation.value[k] &&
      !form.value[k] &&
      notValidated.push(`- ${validation.value[k].title}`);
  });

  if (form.value.email && !isValidEmail(form.value.email)) {
    alert(`Notog'ri email kiritilgan!`);
    return true;
  }

  return (notValidated?.length && notValidated.join("\n")) || null;
};
</script>
