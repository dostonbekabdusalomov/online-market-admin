<template>
  <div class="page-header flex gap-12 items-center mb-16">
    <div class="title">
      <Button
        @click="createModal = true"
        class="transparent w-40 h-40 flex pa-0 center"
      >
        <icon-plus></icon-plus>
      </Button>
      <h1 class="white">Ilova kategoriyalari</h1>
    </div>
    <Search @filter="showFilter = !showFilter" v-model="filter.search"></Search>
    <g-pagination
      v-model="filter.page"
      :limit="filter.limit"
      :page="filter.page"
      :count="count"
      @next="nextPage"
      @prev="prevPage"
    ></g-pagination>
  </div>
  <div class="page-filter" :class="[showFilter && 'active']">
    <div class="page-filter-wrapper">
      <div class="flex gap-16"></div>
    </div>
  </div>
  <div class="page-body">
    <div class="table">
      <table>
        <tr>
          <th class="w-64 t-center">T/r</th>
          <th>Kategoriya nomi</th>
          <th>Rang</th>
          <th class="w-110"></th>
        </tr>
        <tr v-for="(u, idx) in results" :key="u?.id">
          <td class="t-center">
            {{ (filter.page - 1) * filter.limit + idx + 1 }}
          </td>
          <td>
            {{ u?.name }}
          </td>
          <td>
            {{ u?.color }}
          </td>
          <td class="flex items-center gap-8">
            <Button @click="selectDevice(u?.id)" class="blue">
              <icon-pencil></icon-pencil>
            </Button>
            <Button class="red">
              <icon-trash></icon-trash>
            </Button>
          </td>
        </tr>
      </table>
    </div>
  </div>
  <div class="page-footer"></div>
  <CreateModal
    v-if="createModal"
    @cancel="createModal = false"
    @created="refetch"
  ></CreateModal>
  <UpdateModal
    v-if="updateModal"
    :id="selectedId"
    @cancel="updateModal = false"
    @updated="refetch"
  ></UpdateModal>
</template>

<script setup>
import Button from "@/components/g/Button";
import IconPencil from "@/components/icon/Pencil";
import IconTrash from "@/components/icon/Trash";
import IconPlus from "@/components/icon/Plus";
import GPagination from "@/components/g/Pagination";
import CreateModal from "@/components/modal/admin/program-category/Create.vue";
import UpdateModal from "@/components/modal/admin/program-category/Update.vue";
import Search from "@/components/g/Search";
import { computed, onMounted, ref, watch } from "vue";
import axios from "@/plugins/axios";

const filter = ref({
  limit: 15,
  page: 1,
  search: null,
});
const count = ref(0);
const results = ref([]);
const showFilter = ref(false);
const createModal = ref(false);
const updateModal = ref(false);
const selectedId = ref(null);

const selectDevice = (id) => {
  selectedId.value = id;
  updateModal.value = true;
};

onMounted(async () => {
  try {
    await fetchList({ params: { ...params.value } });
  } catch (e) {
    console.error(e);
  }
});

const params = computed(() => {
  let param = {};

  Object.keys(filter.value).forEach((k) => {
    filter.value[k] && (param[k] = filter.value[k]);
  });

  param["offset"] = (param.page - 1) * param.limit;

  return param;
});

const fetchList = async ({ params }) => {
  try {
    const response = await axios.get("/admin/program-category/list", {
      params,
    });
    count.value = response?.data?.count;
    results.value = response?.data?.results;
  } catch (e) {
    console.error(e);
  }
};

const refetch = async () => {
  await fetchList({ params: { ...params.value } });
  createModal.value = false;
  updateModal.value = false;
  selectedId.value = null;
};

watch(
  () => params.value,
  async () => {
    await fetchList({ params: { ...params.value } });
  }
);

const nextPage = async () => {
  filter.value.page++;
};

const prevPage = async () => {
  filter.value.page--;
};
</script>
