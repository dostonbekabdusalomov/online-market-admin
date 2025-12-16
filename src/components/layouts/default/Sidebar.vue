<template>
  <div class="sidebar">
    <div class="sidebar-wrapper pa-20">
      <div class="sidebar-top">
        <!-- <div class="logo"></div> -->
        <div class="title">
          <span>Desktop Manager</span>
        </div>
      </div>
      <ul class="sidebar-menus">
        <li v-for="m in menuList[role]" :key="m.id" class="menu">
          <router-link :to="m?.path">
            <div v-if="m?.icon" v-html="m?.icon"></div>
            <span>{{ m?.title }}</span>
          </router-link>
          <ul v-if="m?.children?.length" class="menu-child">
            <li v-for="ch in m.children" :key="ch.id">
              <router-link :to="ch?.path">
                <component :is="ch?.icon"></component>
                <span>{{ ch?.title }}</span>
              </router-link>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import menus from "@/constants/menu";

const menuList = ref(menus);
const role = ref(null);
const userData = ref({});

onMounted(() => {
  const me =
    (localStorage.getItem("me") && JSON.parse(localStorage.getItem("me"))) ||
    {};
  userData.value = me;
  if (me.role == "ADMIN" && me.id == 1) {
    // console.log(menuList.value['ADMIN'])
    menuList.value["ADMIN"][0].id != 1 &&
      menuList.value["ADMIN"].unshift({
        id: 1,
        title: "Foydalanuvchilar",
        path: "/cabinet/admin/users",
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="#fcfcfc" viewBox="0 0 256 256"><path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"></path></svg>',
      });
  }
  role.value = me?.role;
});
</script>
