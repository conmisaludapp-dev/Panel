import { Platform } from 'react-native'
import * as SecureStore from 'expo-secure-store'

const isWeb = Platform.OS === 'web'

const Storage = {
  async getItem(key) {
    if (isWeb) {
      try {
        return Promise.resolve(localStorage.getItem(key))
      } catch (e) {
        return null
      }
    }
    return SecureStore.getItemAsync(key)
  },
  async setItem(key, value) {
    if (isWeb) {
      try {
        localStorage.setItem(key, value)
        return Promise.resolve()
      } catch (e) {
        return Promise.reject(e)
      }
    }
    return SecureStore.setItemAsync(key, value)
  },
  async deleteItem(key) {
    if (isWeb) {
      try {
        localStorage.removeItem(key)
        return Promise.resolve()
      } catch (e) {
        return Promise.reject(e)
      }
    }
    return SecureStore.deleteItemAsync(key)
  },
}

export default Storage
