import request from '@/utils/request'

export interface LoginForm {
  username: string
  password: string
}

export interface UserInfo {
  id: number
  username: string
  realName: string
  phone: string
  role: number
  hospitalId: number
  status: number
}

export const login = (data: LoginForm) => {
  return request({
    url: '/user/login',
    method: 'POST',
    data,
  })
}

export const getUserInfo = () => {
  return request({
    url: '/user/info',
    method: 'GET',
  })
}

export const getUserList = (params?: any) => {
  return request({
    url: '/user/list',
    method: 'GET',
    params,
  })
}

export const addUser = (data: any) => {
  return request({
    url: '/user/add',
    method: 'POST',
    data,
  })
}

export const updateUser = (data: any) => {
  return request({
    url: '/user/update',
    method: 'PUT',
    data,
  })
}

export const deleteUser = (id: number) => {
  return request({
    url: `/user/delete/${id}`,
    method: 'DELETE',
  })
}
