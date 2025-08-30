declare const verify: (Authorization: string, secret: string) => any;
declare const sign: (data: Record<string, any>, secret: string, option: {
    expiresIn: number | `${number}m` | `${number}h` | `${number}d`;
}) => string;
declare function jwt({ secret, unless, authDoc }?: {
    secret: string;
    unless: (RegExp | string)[];
    authDoc?: boolean;
}): (ctx: any, next: any) => any;

declare const index_jwt: typeof jwt;
declare const index_sign: typeof sign;
declare const index_verify: typeof verify;
declare namespace index {
  export {
    index_jwt as jwt,
    index_sign as sign,
    index_verify as verify,
  };
}

export { index as default };
