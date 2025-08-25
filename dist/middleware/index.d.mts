declare function jwtMv({ secret, unless, authDoc }?: {
    secret: string;
    unless: (RegExp | string)[];
    authDoc?: boolean;
}): (ctx: any, next: any) => any;

declare const _default: {
    sign(data: Record<string, any>, secret: any, option: {
        expiresIn: number | string;
    }): string;
    verify(Authorization: string, secret: any): any;
};

export { jwtMv as jwt, _default as jwtSignVerify };
