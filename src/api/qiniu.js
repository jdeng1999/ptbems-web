import request from '@/utils/request'

export function getToken() {
  return request({
    url: 'http://localhost:8081/user/upload/token',
    method: 'get'
  })
}
