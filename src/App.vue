<script setup lang="ts">
import {useUsersStore} from '@/core/store/index'

const store = useUsersStore()


</script>

<template>
   <n-flex align="center">
    <h1>Учетные записи</h1>
    <n-button type="primary">Добавить</n-button>
  </n-flex>
  <n-flex wrap>
    <div>
      <p>
        Метки
      </p>
    </div>
     <div>
      <p>
        Метки
      </p>
    </div>
     <div>
      <p>
        Метки
      </p>
    </div>
  </n-flex>
</template>

 