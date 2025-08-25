type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
interface IHookArg {
    (ctx: ExtendableContext, next: Next): Promise<any> | any;
    _async?: boolean;
}
interface IErrHookArg {
    (err: any, ctx: ExtendableContext, next: Next): Promise<any> | any;
    _async?: boolean;
}
interface RouteBody {
    method: Method;
    url: string;
    schema?: any;
    onRequest?: IHookArg;
    preHandler?: IHookArg;
    onResponse?: IHookArg;
    onTimeout?: IHookArg;
    onError?: (err: Error, ctx: ExtendableContext, next: Next) => Promise<any> | any;
    handler: (ctx: ExtendableContext, req: RequestOptions) => Promise<any> | any;
}
declare class Router {
    routes: Map<string, RouteBody>;
    docJsonList: any[];
    constructor();
    route(options: RouteBody): void;
    get(url: string, handler: any): void;
    post(url: string, handler: any): void;
    findHandler(ctx: ExtendableContext): RouteBody | undefined;
    autoRouter({ controllerDir, test, createDoc }?: {
        controllerDir: string;
        test?: (fileName: string, route: string) => string | undefined;
        createDoc?: boolean;
    }): void;
    routerMiddleware(): (ctx: ExtendableContext, next: any) => Promise<any>;
}

type ConfigMiddleware<StateT = DefaultState, CustomT = DefaultContext> = Array<[
    Middleware<StateT, CustomT>
]>;
type Middleware<StateT = DefaultState, CustomT = DefaultContext> = ParameterizedContext<StateT, CustomT>;
interface RouterOptions<StateT = DefaultState, CustomT = DefaultContext> {
    debug?: boolean;
    baseDir: string;
    timeout?: number;
    createDoc?: boolean;
    autoRouter?: boolean;
    controllerDir?: string;
    middleware?: ConfigMiddleware;
    extendCtx?: (ctx: ParameterizedContext<StateT, CustomT>) => void;
    filterController?: (fileName: string, route: string) => string | undefined;
}
interface DefaultReq extends RequestOptions {
}
interface DefaultRes extends ResponseOptions {
}
type HookName = 'onRequest' | 'onResponse' | 'onError';
declare class Easy<StateT = DefaultState, CustomT = DefaultContext> extends Router {
    config: Record<string, any>;
    controllerDir: string;
    onRequest: any[];
    onResponse: any[];
    onError: any[];
    timeout: number;
    context: any;
    request: any;
    response: any;
    middleware: any;
    constructor(config: RouterOptions<StateT, CustomT>);
    addHook<T extends HookName>(hookName: T, hookFunction: T extends 'onError' ? IErrHookArg : IHookArg): void;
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
    validate?: (val: any) => boolean;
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
    pattern?: RegExp;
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

type DefaultStateExtends = any;
/**
 * 默认状态
 */
interface DefaultState extends DefaultStateExtends {
}
interface DefaultContextExtends {
}
/**
 * 添加默认上下文
 */
interface DefaultContext extends DefaultContextExtends {
    /**
     * 自定义
     */
    [key: PropertyKey]: any;
}
type Next = (arg?: any) => Promise<any>;
type ParameterizedContext<StateT = DefaultState, CustomT = DefaultContext> = ExtendableContext & {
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
    send: (_message: any, _code?: number) => void;
}
interface ExtendableContext {
    event: {
        [name: string]: any;
    };
    context: {
        [name: string]: any;
    };
    config: Record<string, any>;
    prefix: string;
    request: RequestOptions;
    req: RequestOptions;
    /** 请求url拼接的参数 */
    query?: Record<string, any>;
    params?: Record<string, any>;
    /** 如post提交的参数 */
    body?: Record<string, any>;
    response: ResponseOptions;
    res: ResponseOptions;
    /** 设置响应头 */
    set: ((_field: {
        [key: string]: string;
    }) => void) & ((_field: string, _val: string | string[]) => void);
    send: (_message: any, _code?: number) => void;
    throw: (_code: string | number, _message: any) => any;
    /** 取出对象中的指定字段 */
    pick: (obj: Record<string, any>, keys: string | string[]) => Record<string, any>;
    /** 排除对象中的指定字段 */
    omit: (obj: Record<string, any>, keys: string | string[]) => Record<string, any>;
    verify: (data: any, schema: any) => {
        valid: boolean;
        data: any;
        errors: string[];
    };
    state: Record<string, any>;
    app: Easy<DefaultState, DefaultContext>;
}

type ExtractSchemaType<T extends Record<string, TSchema>> = {
    [K in keyof T]: T[K]['type'] extends 'string' ? string : T[K]['type'] extends 'number' ? number : T[K]['type'] extends 'boolean' ? boolean : never;
};
interface Context<T extends SchemaDefine> extends ExtendableContext {
    query?: T['query'] extends Record<string, TSchema> ? ExtractSchemaType<T['query']> : object;
    params?: T['params'] extends Record<string, TSchema> ? ExtractSchemaType<T['params']> : object;
    body?: T['body'] extends Record<string, TSchema> ? ExtractSchemaType<T['body']> : object;
}
type _Combine<T extends string, U extends string = T> = T extends any ? T | `${T}|${_Combine<Exclude<U, T>>}` : never;
type HandlerConfig<T extends SchemaDefine> = (ctx: Context<T>) => Promise<void> | void;
interface ServiceConfig<T extends SchemaDefine> {
    /** @description 是否禁用该接口 */
    disabled?: boolean;
    /** @description 请求方法 */
    method?: _Combine<Method>;
    schema?: T;
    /** @description 前置拦截器 */
    onRequest?: IHookArg;
    /** @description 后置拦截器 */
    onResponse?: IHookArg;
    /** @description 错误拦截器 */
    onError?: (err: Error, ctx: ExtendableContext, next: Next) => Promise<any> | any;
    /** @description 业务处理函数 */
    handler: HandlerConfig<T>;
}
declare function defineService<T extends SchemaDefine>(config: ServiceConfig<T>): ServiceConfig<T>;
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

export { Easy, type SchemaDefine, Easy as default, defineSchema, defineService };
