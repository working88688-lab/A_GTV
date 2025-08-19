/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-05-29 21:13:25
 * @Description:  漫画记录
 */
import type { CartoonData } from '@types'
import type { Table } from 'dexie'
import Dexie from 'dexie'

type DbData = CartoonData['detail'] & {
  _userID: string
  _current_sid: number
  _episodes: number[]
}

export class CartoonDb extends Dexie {
  records!: Table<DbData>

  constructor() {
    super('CartoonDb')

    this.version(1).stores({
      records: '_userID, id'
    })
  }
}

export const cartoonDb = new CartoonDb()
