/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-10-10 15:35:25
 * @Description:  漫画记录
 */
import type { NovelChapter } from '@types'
import type { Table } from 'dexie'
import Dexie from 'dexie'

type DbData = NovelChapter & {
  _userID: string
  _scroll_top?: number
}

export class NovelDb extends Dexie {
  records!: Table<DbData>

  constructor() {
    super('NovelDb')

    this.version(1).stores({
      records: '[_userID+novel_id]'
    })
  }
}

export const novelDb = new NovelDb()
