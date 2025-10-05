import { defineStore } from "pinia"
import { computed, ref } from "vue"

export interface UserInfo {
    id: number,
    type: "LDPA" | "Локальная" | null,
    login: string | null,
    password: string | null
}


export const useUsersStore = defineStore('user', () => {
    
  const userList = ref<UserInfo[]>([])
 
  function increment(user: UserInfo) {
    console.log(user)
    userList.value.push(user)
  }

  function decrement(id: number) {
    userList.value.filter(user => user.id === id)
  }

  function update(updateUser: UserInfo) {
    userList.value.map(user => {
        if(user.id === updateUser.id) {
            user = updateUser
        }
        return user
    })
  }

  return { userList, increment, decrement, update }

})