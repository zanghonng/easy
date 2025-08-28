import { parentPort, Worker, workerData } from 'node:worker_threads'

export function on(path: string, params?: any, config?: any) {
  return new Promise((resolve, reject) => {
    try {
      const worker = new Worker(new URL(path, import.meta.url), {
        workerData: params,
        ...config,
      })

      let isResolved = false

      const handleMessage = (event: MessageEvent) => {
        if (!isResolved) {
          isResolved = true
          cleanup()
          resolve(event.data)
        }
      }

      const handleError = (error: Error) => {
        if (!isResolved) {
          isResolved = true
          cleanup()
          reject(error)
        }
      }
      function cleanup() {
        worker.removeListener('message', handleMessage)
        worker.removeListener('error', handleError)
      }
      worker.addListener('message', handleMessage)
      worker.addListener('error', handleError)
    }
    catch (error) {
      reject(error)
    }
  })
}

export function emit<T, R>(func: (arg: T) => R) {
  if (!parentPort) {
    throw new Error('parentPort is not available')
  }
  const result = func(workerData as T)
  parentPort.postMessage(result)
}

// on('./worker.ts', { a: 1 }).then((res) => {
//   console.log(res)
// })
// emit((parmas) => {
//   return parmas.a + 1
// })
