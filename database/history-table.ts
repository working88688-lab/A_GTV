import type { Table } from 'dexie'

import Dexie from 'dexie'

type DbData = any & {
  _userID: string
  _watch_at: number
}

export class HistoryDb extends Dexie {
  games!: Table<DbData>
  videos!: Table<DbData>
  tiktoks!: Table<DbData>
  scandalous!: Table<DbData>
  novels!: Table<DbData>
  images!: Table<DbData>
  audios!: Table<DbData>
  posts!: Table<DbData>
  comics!: Table<DbData>
  episodes!: Table<DbData>
  cartoon!: Table<DbData>
  collect!: Table<DbData>
  seed!: Table<DbData>
  original!: Table<DbData>
  constructor() {
    super('HistoryDb')

    this.version(1).stores({
      games: 'id, _userID, _watch_at',
      videos: 'id, _userID, _watch_at',
      tiktoks: 'id, _userID, _watch_at',
      scandalous: 'id, _userID, _watch_at',
      novels: 'id, _userID, _watch_at',
      images: 'id, _userID, _watch_at',
      audios: 'id, _userID, _watch_at',
      posts: 'id, _userID, _watch_at',
      comics: 'id, _userID, _watch_at',
      episodes: 'id, _userID, _watch_at',
      cartoon: 'id, _userID, _watch_at',
      collect: 'id, _userID, _watch_at',
      seed: 'id, _userID, _watch_at',
      original: 'id, _userID, _watch_at',
    })
  }
}

export const historyDb = new HistoryDb()
export type Tables = 'games' | 'videos' | 'tiktoks' | 'scandalous' | 'novels' | 'images' | 'audios' | 'posts' | 'comics' | 'episodes' | 'cartoon' | 'collect' | 'seed' | 'original'
