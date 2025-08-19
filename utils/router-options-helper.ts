/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-09-30 10:54:32
 * @Description: 自定义路由
 */

import type { RouteRecordRaw } from 'vue-router'

// 生成
export function routerHandler(baseRoutes: RouteRecordRaw[]) {
  let routers: RouteRecordRaw[] = []

  const get_path = (_path: string) => {
    const paths = _path.split('/')
    return {
      file_path: paths.slice(1).filter(item => item),
    }
  }
  // 页面处理
  for (const route of baseRoutes) {
    const { name, path, meta } = route

    const { file_path } = get_path(path)

    routers = [
      ...routers,
      {
        name,
        path,
        component: () => {
          const [tabName, moduleName] = file_path

          if (file_path.length === 0) {
            return import(`~/views/${name as string}.vue`).then(r => r.default || r)
          }
          if (file_path.length === 1) {
            return import(`~/views/${tabName}.vue`).then(r => r.default || r)
          }
          if (file_path.length === 2) {
            return import(`~/views/${tabName}/${name as string}.vue`).then(r => r.default || r)
          }

          return import(`~/views/${tabName}/${moduleName}/${name as string}.vue`).then(r => r.default || r)
        },
        meta: { ...meta, layout: 'mobile' },
      },
    ]
  }
  // 404
  routers.push({
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import(`@views/error.vue`).then(r => r.default || r),
    meta: {
      layout: 'mobile',
      keepalive: false,
      bottom: true,
      title: '',
    },
  })

  return routers
}
