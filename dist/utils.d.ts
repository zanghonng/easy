interface Cache {
    get: (key: string) => any;
    set: <T>(key: string, value: T, expire: number) => T;
    del: (key: string) => any;
}
type Expire = number | undefined | `${number}m` | `${number}h` | `${number}d`;
interface CacheConfig {
    prefix: string;
    expire: Expire;
}
interface CacheContext {
    request?: {
        path: string;
    };
}
declare function useCache(cache: Cache, { prefix: cacheKeyPrefix, expire: globalExpire }?: CacheConfig): <R>(this: CacheContext | void, key: string, func: (cacheKey?: string) => R | Promise<R>, config?: Expire | {
    expire?: Expire;
    clearCache?: boolean;
}) => Promise<R> | R;

declare function randomId(): string;
declare function shortRandomId(): string;
declare function createMd5(str: string): string;
declare function createSha1(str: string): string;
declare function createSha256(str: string): string;
declare function createSha3(str: string): string;

type BaseType = string | number | boolean | null | undefined;
type ComparisonOperator = '>' | '<' | '>=' | '<=' | '!=' | '$like';
type ExactlyOne<T, K extends keyof T = keyof T> = K extends keyof T ? {
    [P in K]: T[P];
} & {
    [P in Exclude<keyof T, K>]?: never;
} : never;
type StrictComparisonType = ExactlyOne<Record<ComparisonOperator, BaseType>>;
type TValue = BaseType | StrictComparisonType;
interface TQuery {
    [key: string]: TValue;
}
interface DataBaseOptions {
    where?: TQuery | TQuery[];
    order?: 'DESC' | 'ASC';
    limit?: number;
}
interface DataBase {
    create: <T>(tableName: string, value: Record<string, any> | Record<string, any>[]) => Promise<T | void | null>;
    findBy: <T>(tableName: string, options: DataBaseOptions) => Promise<T[] | void | null>;
    update: (tableName: string, value: Record<string, any>, options: Pick<DataBaseOptions, 'where'>) => Promise<any>;
    destroy: (tableName: string, options: Pick<DataBaseOptions, 'where'>) => Promise<any>;
    count: (tableName: string, options: Pick<DataBaseOptions, 'where'>) => Promise<any>;
}
interface DataBaseConfig {
    database?: 'mysql' | 'mongodb';
    id?: 'id' | '_id';
}
declare function useDb(db: DataBase, config?: DataBaseConfig): {
    /**
     * 添加一条记录到表
     * @param {string} tableName 表名
     * @param {Record<string, any>} data 数据
     */
    addOne(tableName: string, data: Record<string, any>): Promise<unknown>;
    /**
     * 添加多条记录到表
     * @param {string} tableName 表名
     * @param {Record<string, any>[]} data 数据
     */
    addList(tableName: string, data: Record<string, any>[]): Promise<unknown>;
    /**
     * 删除一条记录
     * @param {string} tableName 表名
     * @param {string | number} id 记录的id
     */
    removeById(tableName: string, id: string | number): Promise<any>;
    /**
     * 根据条件删除记录
     * @param {string} tableName 表名
     * @param {TQuery | TQuery[]} query 查询条件
     */
    removeBy(tableName: string, where: TQuery | TQuery[]): Promise<any>;
    /**
     * 根据id更新记录
     * @param {string} tableName 表名
     * @param {string | number} id 记录的id
     * @param {Record<string, any>} data 更新的数据
     */
    updateById(tableName: string, id: string | number, data: Record<string, any>): Promise<any>;
    /**
     * 根据条件更新记录
     * @param {string} tableName 表名
     * @param {Record<string, any>} data 更新的数据
     * @param {TQuery | TQuery[]} query 查询条件
     */
    updateBy(tableName: string, data: Record<string, any>, where: TQuery | TQuery[]): Promise<any>;
    /**
     * 根据id查询记录
     * @param {string} tableName 表名
     * @param {string | number} id id
     * @returns {Promise<Record<string, any>>} 查询结果
     */
    findById(tableName: string, id: string | number): Promise<void | unknown[] | null>;
    /**
     * 根据条件查询记录
     * @param {string} tableName 表名
     * @param {DataBaseOptions} options 查询条件
     * @returns {Promise<Record<string, any>[]>} 查询结果
     */
    findBy(tableName: string, options?: DataBaseOptions): Promise<void | unknown[] | null>;
};

declare function request(url: string, method?: string, config?: {}): Promise<Response>;
declare function get(url: string, config?: {}): Promise<Response>;
declare function post(url: string, config?: {}): Promise<Response>;

/**
 * 将对象的key值下划线转为驼峰
 * @param obj 需要转换的对象
 * @returns key为驼峰格式的新对象
 */
declare function toCamelCase<T extends Record<string, any>>(obj: T): Record<string, any>;

export { createMd5, createSha1, createSha256, createSha3, get, post, randomId, request, shortRandomId, toCamelCase, useCache, useDb };
export type { DataBase, DataBaseConfig, DataBaseOptions, TQuery };
