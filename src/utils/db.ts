interface DataBase {
  collection: (key: string) => any
  set: <T>(key: string, value: T, expire: number) => T
  del: (key: string) => any
}

export default function useDb(db: DataBase) {
  return {
    _getTable(tableName: string) {
      if (!db) {
        throw new Error('请先初始化数据库')
      }
      return db.collection(tableName)
    },
    /* 可以为数组或对象 */
    add(tableName: string, obj: any | any[]) {
      return this._getTable(tableName).add(obj)
    },
    /* 通过id移除单条 */
    removeById(tableName: string, id: any) {
      return this._getTable(tableName).doc(id).remove()
    },
    /* 移除符合条件的数据 */
    removeBy(tableName: string, query = {}) {
      return this._getTable(tableName).where(query).remove()
    },
    /* 更新单条数据 */
    updateById(tableName: string, id: any, obj = {}) {
      return this._getTable(tableName).doc(id).update(obj)
    },
    /* 更新符合条件的数据 */
    updateBy(tableName: string, query = {}, obj = {}) {
      return this._getTable(tableName).where(query).update(obj)
    },
    /* 获取单条通过id */
    findById(tableName: string, id: any) {
      return this._getTable(tableName).doc(id).get({
        getOne: true,
      })
    },
    /* 获取单条通过条件查询 */
    findBy(tableName: string, query = {}, config = {}) {
      return this._getTable(tableName).where(query).get(config)
    },
  }
}
