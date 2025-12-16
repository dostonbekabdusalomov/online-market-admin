<template>
  <div class="registration-token">
    <div class="wrapper">
      <form v-if="!isSubmitted" action="submit">
        <h1>Smart DM</h1>
        <p>Tizimdan ro'yxatdan o'tish</p>
        <Input
          v-model="form.fullName"
          label="F.I.O"
          placeholder="Kiriting"
        ></Input>
        <InputMask
          :required="false"
          v-model="form.phone"
          label="Telefon raqami"
          placeholder="+998 "
        ></InputMask>
        <Input
          type="number"
          v-model="form.pinfl"
          label="PINFL"
          placeholder="Kiriting"
        ></Input>
        <Input
          v-model="form.deviceName"
          label="Qurilma nomi"
          placeholder="Kiriting"
        ></Input>
        <Button @click.prevent="register" class="big main text-center mt-18"
          >Ro'yxatdan o'tish</Button
        >
      </form>
      <div class="submitted" v-else>
        <h1>Ro'yxatdan o'tish muvaffaqiyatli amalga oshirildi</h1>
        <p>
          Dastur
          <a href="#download" @click.prevent="downloadApp(deviceUID)"
            >app.zip</a
          >
          fayli shaklida yuklab olindi!
        </p>
        <Button @click="reset" class="big main">
          Qayta ro'yxatdan o'tish
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { onMounted, ref } from "vue";
import axios from "@/plugins/axios";
import Input from "@/components/g/Input.vue";
import InputMask from "@/components/g/InputMask.vue";
import Button from "@/components/g/Button.vue";

const route = useRoute();

const form = ref({
  fullName: "",
  phone: "",
  pinfl: "",
  deviceName: "",
});
const isSubmitted = ref(false);
const submitting = ref(false);
const deviceUID = ref(null);
const downloading = ref(false);

const checkPinfl = async () => {
  try {
    await axios.post(`/employee/check/pinfl/${form.value.pinfl}`);
    return true;
  } catch (e) {
    console.error(e);
    alert(e);
    return false;
  }
};

const checkToken = async () => {
  try {
    const response = await axios.get(
      `/check/registration/token/${route.params.token}`
    );
    console.log(response);
  } catch (e) {
    console.error(e);
    alert(e);
  }
};

const reset = () => {
  form.value = {
    fullName: "",
    phone: "",
    pinfl: "",
    deviceName: "",
  };
  isSubmitted.value = false;
  deviceUID.value = null;
};

const register = async () => {
  if (submitting.value) {
    alert("Iltimos kuting, ro'yxatdan o'tish amalga oshirilmoqda!");
    return;
  }

  if (
    !form.value.fullName ||
    !form.value.phone ||
    !form.value.pinfl ||
    !form.value.deviceName
  ) {
    alert("Barcha ma'lumotlarni to'ldiring");
  }

  if (form.value.pinfl.length != 14) {
    alert("Noto'g'ri PINFL!");
    return;
  }

  if (!(await checkPinfl())) {
    alert("Ushbu PINFL tizimda mavjud!");
    return;
  }

  try {
    submitting.value = true;
    const response = await axios.post("/employee/registration", {
      fullName: form.value.fullName,
      phone: form.value.phone,
      pinfl: form.value.pinfl,
      deviceName: form.value.deviceName,
    });
    deviceUID.value = response?.data?.deviceUID;
    await downloadApp(response?.data?.deviceUID);
    isSubmitted.value = true;
  } catch (e) {
    console.error(e);
    alert(e);
  }

  submitting.value = false;
};

const downloadApp = async (deviceUID) => {
  if (!deviceUID) {
    alert("Qurilma topilmadi!");
    return;
  }
  if (downloading.value) {
    alert("Yuklab olish davom etmoqda!");
    return;
  }
  try {
    downloading.value = true;
    const response = await axios.post(
      "/employee/download/program",
      { deviceUID },
      {
        responseType: "blob", // important for binary files
      }
    );

    // Create blob URL
    const url = window.URL.createObjectURL(new Blob([response]));

    // Create temp link and trigger download
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "app.zip"); // file name
    document.body.appendChild(link);
    link.click();

    // Cleanup
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (e) {
    console.error("Download failed:", e);
    alert("Download failed", e);
  }

  downloading.value = false;
};

onMounted(() => {
  if (route.params.token != "PWUY9aYfIu7m7lQ4mD2Ne") {
    alert("Invalid link!");
    window.location.href = "https://www.youtube.com";
    return;
  }
});
</script>
