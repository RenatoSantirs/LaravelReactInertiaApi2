import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\OrderController::index
* @see app/Http/Controllers/OrderController.php:10
* @route '/orders'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/orders',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\OrderController::index
* @see app/Http/Controllers/OrderController.php:10
* @route '/orders'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OrderController::index
* @see app/Http/Controllers/OrderController.php:10
* @route '/orders'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::index
* @see app/Http/Controllers/OrderController.php:10
* @route '/orders'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\OrderController::index
* @see app/Http/Controllers/OrderController.php:10
* @route '/orders'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::index
* @see app/Http/Controllers/OrderController.php:10
* @route '/orders'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::index
* @see app/Http/Controllers/OrderController.php:10
* @route '/orders'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/orders/{order}'
*/
const show5d07ec4e36119df081df6c80b02e8808 = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show5d07ec4e36119df081df6c80b02e8808.url(args, options),
    method: 'get',
})

show5d07ec4e36119df081df6c80b02e8808.definition = {
    methods: ["get","head"],
    url: '/orders/{order}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/orders/{order}'
*/
show5d07ec4e36119df081df6c80b02e8808.url = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { order: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { order: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            order: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        order: typeof args.order === 'object'
        ? args.order.id
        : args.order,
    }

    return show5d07ec4e36119df081df6c80b02e8808.definition.url
            .replace('{order}', parsedArgs.order.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/orders/{order}'
*/
show5d07ec4e36119df081df6c80b02e8808.get = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show5d07ec4e36119df081df6c80b02e8808.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/orders/{order}'
*/
show5d07ec4e36119df081df6c80b02e8808.head = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show5d07ec4e36119df081df6c80b02e8808.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/orders/{order}'
*/
const show5d07ec4e36119df081df6c80b02e8808Form = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show5d07ec4e36119df081df6c80b02e8808.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/orders/{order}'
*/
show5d07ec4e36119df081df6c80b02e8808Form.get = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show5d07ec4e36119df081df6c80b02e8808.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/orders/{order}'
*/
show5d07ec4e36119df081df6c80b02e8808Form.head = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show5d07ec4e36119df081df6c80b02e8808.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show5d07ec4e36119df081df6c80b02e8808.form = show5d07ec4e36119df081df6c80b02e8808Form
/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/mis-compras/{order}'
*/
const show2a355ed14a2082be3a3b0cf114c870f9 = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show2a355ed14a2082be3a3b0cf114c870f9.url(args, options),
    method: 'get',
})

show2a355ed14a2082be3a3b0cf114c870f9.definition = {
    methods: ["get","head"],
    url: '/mis-compras/{order}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/mis-compras/{order}'
*/
show2a355ed14a2082be3a3b0cf114c870f9.url = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { order: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { order: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            order: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        order: typeof args.order === 'object'
        ? args.order.id
        : args.order,
    }

    return show2a355ed14a2082be3a3b0cf114c870f9.definition.url
            .replace('{order}', parsedArgs.order.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/mis-compras/{order}'
*/
show2a355ed14a2082be3a3b0cf114c870f9.get = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show2a355ed14a2082be3a3b0cf114c870f9.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/mis-compras/{order}'
*/
show2a355ed14a2082be3a3b0cf114c870f9.head = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show2a355ed14a2082be3a3b0cf114c870f9.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/mis-compras/{order}'
*/
const show2a355ed14a2082be3a3b0cf114c870f9Form = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show2a355ed14a2082be3a3b0cf114c870f9.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/mis-compras/{order}'
*/
show2a355ed14a2082be3a3b0cf114c870f9Form.get = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show2a355ed14a2082be3a3b0cf114c870f9.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::show
* @see app/Http/Controllers/OrderController.php:22
* @route '/mis-compras/{order}'
*/
show2a355ed14a2082be3a3b0cf114c870f9Form.head = (args: { order: number | { id: number } } | [order: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show2a355ed14a2082be3a3b0cf114c870f9.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show2a355ed14a2082be3a3b0cf114c870f9.form = show2a355ed14a2082be3a3b0cf114c870f9Form

export const show = {
    '/orders/{order}': show5d07ec4e36119df081df6c80b02e8808,
    '/mis-compras/{order}': show2a355ed14a2082be3a3b0cf114c870f9,
}

/**
* @see \App\Http\Controllers\OrderController::misCompras
* @see app/Http/Controllers/OrderController.php:33
* @route '/mis-compras'
*/
export const misCompras = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: misCompras.url(options),
    method: 'get',
})

misCompras.definition = {
    methods: ["get","head"],
    url: '/mis-compras',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\OrderController::misCompras
* @see app/Http/Controllers/OrderController.php:33
* @route '/mis-compras'
*/
misCompras.url = (options?: RouteQueryOptions) => {
    return misCompras.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\OrderController::misCompras
* @see app/Http/Controllers/OrderController.php:33
* @route '/mis-compras'
*/
misCompras.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: misCompras.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::misCompras
* @see app/Http/Controllers/OrderController.php:33
* @route '/mis-compras'
*/
misCompras.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: misCompras.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\OrderController::misCompras
* @see app/Http/Controllers/OrderController.php:33
* @route '/mis-compras'
*/
const misComprasForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: misCompras.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::misCompras
* @see app/Http/Controllers/OrderController.php:33
* @route '/mis-compras'
*/
misComprasForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: misCompras.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\OrderController::misCompras
* @see app/Http/Controllers/OrderController.php:33
* @route '/mis-compras'
*/
misComprasForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: misCompras.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

misCompras.form = misComprasForm

const OrderController = { index, show, misCompras }

export default OrderController