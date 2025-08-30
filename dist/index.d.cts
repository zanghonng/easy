type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
interface IHookArg {
    (ctx: Context, next: Next): Promise<any> | any;
    _async?: boolean;
}
interface IErrHookArg {
    (err: any, ctx: Context, next: Next): Promise<any> | any;
    _async?: boolean;
}
interface RouteBody {
    method?: Method;
    path: string;
    fullUrl?: string;
    disabledVerify?: boolean;
    schema?: any;
    onRequest?: IHookArg;
    preHandler?: IHookArg;
    onResponse?: IHookArg;
    onTimeout?: IHookArg;
    onError?: (err: Error, ctx: Context, next: Next) => Promise<any> | any;
    handler: (ctx: Context, req: RequestOptions) => Promise<any> | any;
}
declare class Router {
    routes: Map<string, RouteBody>;
    docJsonList: any[];
    constructor();
    route(options: RouteBody): void;
    get(path: string, handler: any): void;
    post(path: string, handler: any): void;
    findHandler(ctx: Context): RouteBody | undefined;
    autoRouter({ controllerDir, test, prefix, createDoc, defaultMethod }?: {
        controllerDir: string;
        prefix?: string;
        defaultMethod: Method;
        test?: (fileName: string, route: string) => string | undefined;
        createDoc?: boolean;
    }): Record<string, {
        path: string;
        file: string;
        handler: any;
        fullUrl: string;
    }>;
    routerMiddleware(): (ctx: Context, next: any) => Promise<any>;
}

type ConfigMiddleware<StateT = CustomState, CustomT = CustomContext> = Array<[
    Middleware<StateT, CustomT>
]>;
type Middleware<StateT = CustomState, CustomT = CustomContext> = Context<StateT, CustomT>;
interface EasyOptions {
    /**
     * 默认路由前缀
     */
    prefix?: string;
    debug?: boolean;
    baseDir: string;
    createDoc?: boolean;
    autoRouter?: boolean;
    defaultMethod?: Method;
    controllerDir?: string;
    middleware?: ConfigMiddleware;
    extendCtx?: (ctx: Context) => void;
    filterController?: (fileName: string, route: string) => string | undefined;
}
interface DefaultReq extends RequestOptions {
}
interface DefaultRes extends ResponseOptions {
}
type EventName = 'request' | 'response' | 'error';
declare class Easy extends Router {
    config: EasyOptions;
    controllerDir: string;
    onRequest: any[];
    onResponse: any[];
    onError: any[];
    context: Context<CustomState, CustomContext>;
    request: any;
    response: any;
    middleware: any;
    constructor(config: EasyOptions);
    on<T extends EventName>(hookName: T, hookFunction: T extends 'error' ? IErrHookArg : IHookArg): void;
    use(fn: {
        (ctx: any, next: any): void;
    }): this;
    createContext(req: DefaultReq, res: DefaultRes): any;
    serve(req: DefaultReq, res: DefaultRes): Promise<any>;
    private failed;
    runHook(hook: any, args: any): any;
    private _runHooks;
}

interface BaseSchemaField<T> {
    type: T;
    required?: boolean;
    message?: Record<string, string>;
    default?: any;
    desc?: string;
    pattern?: (val: any) => boolean;
}
type SchemaField<T extends string> = T extends 'number' ? BaseSchemaField<T> & {
    min?: number;
    max?: number;
    message?: {
        min?: string;
        max?: string;
        type?: string;
        required?: string;
    };
} : T extends 'string' ? BaseSchemaField<T> & {
    maxLength?: number;
    message?: {
        maxLength?: string;
        pattern?: string;
        type?: string;
        required?: string;
    };
} : T extends 'object' ? BaseSchemaField<T> & {
    properties?: SchemaDefine$1;
    default?: () => Record<string, any>;
    message?: {
        type?: string;
    };
} : T extends 'array' ? BaseSchemaField<T> & {
    message?: {
        type?: string;
    };
    default?: () => any[];
} : BaseSchemaField<T>;
interface SchemaDefine$1 {
    [key: string]: SchemaField<'number' | 'string' | 'object' | 'array' | 'boolean'>;
}

type Next = (arg?: any) => Promise<any>;
type Context<StateT = CustomState, CustomT = CustomContext> = BaseContext & {
    state: StateT;
} & CustomT;
interface RequestOptions {
    method?: Method;
    path: string;
    url: string;
    headers: Record<string, string>;
    query: Record<string, any>;
    querystring: string;
    params: Record<string, any>;
    body: Record<string, any> | string | null;
    data: Record<string, any>;
}
interface ResponseOptions {
    status: number;
    headers: Record<string, string>;
    body: Record<string, any> | string | null;
    send: (data: any, _code?: number) => void;
    html: (data: any) => void;
    text: (data: any) => void;
    json: (data: any) => void;
}
interface BaseContext {
    event: {
        [name: string]: any;
    };
    context: {
        [name: string]: any;
    };
    config: EasyOptions;
    /** easy框架请求参数 */
    request: RequestOptions;
    /** 适配器请求参数,node环境下为原生请求对象,其它根据适配器返回响应的数据 */
    req: RequestOptions;
    /** 请求url拼接的参数 */
    query?: Record<string, any>;
    /** 获取如 /user/:id 中id参数 */
    params?: Record<string, any>;
    /** 如post提交的参数 */
    body?: Record<string, any>;
    /** easy框架 响应参数 */
    response: ResponseOptions;
    /** 适配器响应参数,node环境下为原生响应对象,其它根据适配器返回响应的数据 */
    res: ResponseOptions;
    /** 设置响应头 ctx.set('Auth', 'Bearer xxx') */
    set: ((_field: {
        [key: string]: string;
    }) => void) & ((_field: string, _val: string | string[]) => void);
    /** 发送响应数据,框架内部自动判断数据类型适配响应头 */
    send: (_message: any, _code?: number) => void;
    /** 响应html */
    html: (data: any) => void;
    /** 响应text */
    text: (data: any) => void;
    /** 响应json */
    json: (data: any) => void;
    throw: (_code: string | number, _message: any) => any;
    /** 取出对象中的指定字段，只支持对象第一层 */
    pick: (obj: Record<string, any>, keys: string | string[]) => Record<string, any>;
    /** 排除对象中的指定字段，只支持对象第一层 */
    omit: (obj: Record<string, any>, keys: string | string[]) => Record<string, any>;
    /** 将对象中的key下划线转为驼峰 */
    /** 获取当前时间戳 */
    timestamp: number;
    verify: (data: any, schema: any) => {
        valid: boolean;
        data: any;
        errors: string[];
    };
    /** 扩展上下文，支持用户自定义设置的属性 */
    state: Record<string, any>;
    /** easy框架 app对象 */
    app: Easy;
}

declare function isAsyncFunction(fn: any): boolean;
declare class LRUCache {
    size: number;
    cache: Map<any, any>;
    constructor(size?: string | number);
    /**
     *
     * 获取值
     */
    get(key: any): any;
    /**
     *
     * 覆盖最老的
     */
    set(key: any, value: any): void;
    remove(key: any): void;
    print(): void;
    clear(): void;
}

type DefaultStateExtends = any;
/**
 * 默认状态
 */
interface CustomState extends DefaultStateExtends {
}
interface DefaultContextExtends {
}
/**
 * 自定义上下文
 */
interface CustomContext extends DefaultContextExtends {
    /**
     * 自定义
     */
    [key: PropertyKey]: any;
}
type ExtractSchemaType<T extends Record<string, TSchema>> = {
    [K in keyof T]: T[K]['type'] extends 'string' ? string : T[K]['type'] extends 'number' ? number : T[K]['type'] extends 'boolean' ? boolean : never;
};
interface ExpandContext<T extends SchemaDefine> extends Context<CustomState, CustomContext> {
    query: T['query'] extends Record<string, TSchema> ? ExtractSchemaType<T['query']> : object;
    params: T['params'] extends Record<string, TSchema> ? ExtractSchemaType<T['params']> : object;
    body: T['body'] extends Record<string, TSchema> ? ExtractSchemaType<T['body']> : object;
}
type _Combine<T extends string, U extends string = T> = T extends any ? T | `${T}|${_Combine<Exclude<U, T>>}` : never;
type HandlerConfig<T extends SchemaDefine> = (this: ExpandContext<T>, ctx: ExpandContext<T>, request: RequestOptions) => Promise<void> | void;
interface ServiceConfig<T extends SchemaDefine = SchemaDefine> {
    /** @description 是否禁用该接口 */
    disabled?: boolean;
    /** @description 是否禁用该接口的schema验证 */
    disabledVerify?: boolean;
    /** @description 请求方法 */
    method?: _Combine<Method>;
    schema?: T;
    /** @description 前置拦截器 */
    onRequest?: IHookArg;
    /** @description 后置拦截器 */
    onResponse?: IHookArg;
    /** @description 错误拦截器 */
    onError?: (err: Error, ctx: Context, next: Next) => Promise<any> | any;
    /** @description 业务处理函数 */
    handler: HandlerConfig<T>;
}
declare function defineService<T extends SchemaDefine = SchemaDefine>(config: ServiceConfig<T>): ServiceConfig<T>;
type TSchema = SchemaField<'number' | 'string' | 'object' | 'array' | 'boolean'>;
interface SchemaDefine {
    /** @description 接口描述 */
    desc?: string;
    query?: {
        [key: string]: TSchema;
    };
    params?: {
        [key: string]: TSchema;
    };
    body?: {
        [key: string]: TSchema;
    };
    response?: {
        [key: string]: TSchema;
    };
}
declare function defineSchema<S extends SchemaDefine>(schema: S): S;
declare module './index' {
    interface CustomContext {
    }
    interface CustomState {
    }
}

// @ts-ignore
export = Easy;
export { Easy, LRUCache, defineSchema, defineService, isAsyncFunction };
export type { CustomContext, CustomState, SchemaDefine };
