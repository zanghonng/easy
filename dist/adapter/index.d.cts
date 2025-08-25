declare function nodeServerWrap(callback: (req: any, res?: any) => Promise<any>, port?: number): void;

type UniCloudEvent$1 = Record<string, any>;
interface UniCloudContext {
    SOURCE: string;
}
declare function uniCloudFuncWrap(callback: (arg: any) => Promise<any>, event: UniCloudEvent$1, context: UniCloudContext): Promise<any>;

type UniCloudEvent = Record<string, any>;
declare function uniCloudObjWrap(callback: (arg: any) => Promise<any>, event: UniCloudEvent, global: any, prefix?: string): Promise<any>;

export { nodeServerWrap, uniCloudFuncWrap, uniCloudObjWrap };
