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

declare function get(url: string, config?: {}): Promise<Response>;
declare function post(url: string, config?: {}): Promise<Response>;

/**
 * 将对象的key值下划线转为驼峰
 * @param obj 需要转换的对象
 * @returns key为驼峰格式的新对象
 */
declare function toCamelCase<T extends Record<string, any>>(obj: T): Record<string, any>;

export { createMd5, createSha1, createSha256, createSha3, get, post, randomId, shortRandomId, toCamelCase };
export type { DataBase, DataBaseConfig, DataBaseOptions, TQuery };
