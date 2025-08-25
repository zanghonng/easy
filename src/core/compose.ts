type Next = (arg?: any) => Promise<any>

type Middleware<T> = (context: T, next: Next) => any
type ComposedMiddleware<T> = (context: T, next?: Next) => Promise<void>

/**
 * Compose `middleware` returning
 * a fully valid middleware comprised
 * of all those which are passed.
 *
 * @param {Array} middleware
 * @return {Function}
 * @api public
 */
export default function compose<T>(middleware: Array<Middleware<T>>): ComposedMiddleware<T> {
  /**
   * @param {object} context
   * @return {Promise}
   * @api public
   */
  return function (context, next) {
    // last called middleware #
    let index = -1
    return dispatch(0)
    function dispatch(i: number): any {
      if (i <= index) return Promise.reject(new Error('next() called multiple times'))
      index = i
      let fn = middleware[i]
      if (i === middleware.length) fn = next as any

      if (!fn) return Promise.resolve()
      try {
        return Promise.resolve(fn(context, dispatch.bind(null, i + 1)))
      }
      catch (err) {
        return Promise.reject(err)
      }
    }
  }
}
