type UniCloudEvent = Record<string, any>

interface UniCloudContext {}

declare let uniCloud: {
  $args: any
  $ctx: any
  httpclient: any
  database: () => any
}
