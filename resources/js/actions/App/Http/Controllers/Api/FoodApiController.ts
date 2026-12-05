import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\FoodApiController::index
* @see app/Http/Controllers/Api/FoodApiController.php:18
* @route '/api/foods'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/api/foods',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\FoodApiController::index
* @see app/Http/Controllers/Api/FoodApiController.php:18
* @route '/api/foods'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\FoodApiController::index
* @see app/Http/Controllers/Api/FoodApiController.php:18
* @route '/api/foods'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::index
* @see app/Http/Controllers/Api/FoodApiController.php:18
* @route '/api/foods'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::index
* @see app/Http/Controllers/Api/FoodApiController.php:18
* @route '/api/foods'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::index
* @see app/Http/Controllers/Api/FoodApiController.php:18
* @route '/api/foods'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::index
* @see app/Http/Controllers/Api/FoodApiController.php:18
* @route '/api/foods'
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
* @see \App\Http\Controllers\Api\FoodApiController::store
* @see app/Http/Controllers/Api/FoodApiController.php:36
* @route '/api/foods'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/api/foods',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\FoodApiController::store
* @see app/Http/Controllers/Api/FoodApiController.php:36
* @route '/api/foods'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\FoodApiController::store
* @see app/Http/Controllers/Api/FoodApiController.php:36
* @route '/api/foods'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::store
* @see app/Http/Controllers/Api/FoodApiController.php:36
* @route '/api/foods'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::store
* @see app/Http/Controllers/Api/FoodApiController.php:36
* @route '/api/foods'
*/
storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

store.form = storeForm

/**
* @see \App\Http\Controllers\Api\FoodApiController::show
* @see app/Http/Controllers/Api/FoodApiController.php:24
* @route '/api/foods/{food}'
*/
export const show = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/api/foods/{food}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\FoodApiController::show
* @see app/Http/Controllers/Api/FoodApiController.php:24
* @route '/api/foods/{food}'
*/
show.url = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { food: args }
    }

    if (Array.isArray(args)) {
        args = {
            food: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        food: args.food,
    }

    return show.definition.url
            .replace('{food}', parsedArgs.food.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\FoodApiController::show
* @see app/Http/Controllers/Api/FoodApiController.php:24
* @route '/api/foods/{food}'
*/
show.get = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::show
* @see app/Http/Controllers/Api/FoodApiController.php:24
* @route '/api/foods/{food}'
*/
show.head = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::show
* @see app/Http/Controllers/Api/FoodApiController.php:24
* @route '/api/foods/{food}'
*/
const showForm = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::show
* @see app/Http/Controllers/Api/FoodApiController.php:24
* @route '/api/foods/{food}'
*/
showForm.get = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::show
* @see app/Http/Controllers/Api/FoodApiController.php:24
* @route '/api/foods/{food}'
*/
showForm.head = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

/**
* @see \App\Http\Controllers\Api\FoodApiController::update
* @see app/Http/Controllers/Api/FoodApiController.php:49
* @route '/api/foods/{food}'
*/
export const update = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/api/foods/{food}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Api\FoodApiController::update
* @see app/Http/Controllers/Api/FoodApiController.php:49
* @route '/api/foods/{food}'
*/
update.url = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { food: args }
    }

    if (Array.isArray(args)) {
        args = {
            food: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        food: args.food,
    }

    return update.definition.url
            .replace('{food}', parsedArgs.food.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\FoodApiController::update
* @see app/Http/Controllers/Api/FoodApiController.php:49
* @route '/api/foods/{food}'
*/
update.put = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::update
* @see app/Http/Controllers/Api/FoodApiController.php:49
* @route '/api/foods/{food}'
*/
update.patch = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::update
* @see app/Http/Controllers/Api/FoodApiController.php:49
* @route '/api/foods/{food}'
*/
const updateForm = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::update
* @see app/Http/Controllers/Api/FoodApiController.php:49
* @route '/api/foods/{food}'
*/
updateForm.put = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::update
* @see app/Http/Controllers/Api/FoodApiController.php:49
* @route '/api/foods/{food}'
*/
updateForm.patch = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PATCH',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

update.form = updateForm

/**
* @see \App\Http\Controllers\Api\FoodApiController::destroy
* @see app/Http/Controllers/Api/FoodApiController.php:68
* @route '/api/foods/{food}'
*/
export const destroy = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/api/foods/{food}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\FoodApiController::destroy
* @see app/Http/Controllers/Api/FoodApiController.php:68
* @route '/api/foods/{food}'
*/
destroy.url = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { food: args }
    }

    if (Array.isArray(args)) {
        args = {
            food: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        food: args.food,
    }

    return destroy.definition.url
            .replace('{food}', parsedArgs.food.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\FoodApiController::destroy
* @see app/Http/Controllers/Api/FoodApiController.php:68
* @route '/api/foods/{food}'
*/
destroy.delete = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::destroy
* @see app/Http/Controllers/Api/FoodApiController.php:68
* @route '/api/foods/{food}'
*/
const destroyForm = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Api\FoodApiController::destroy
* @see app/Http/Controllers/Api/FoodApiController.php:68
* @route '/api/foods/{food}'
*/
destroyForm.delete = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

const FoodApiController = { index, store, show, update, destroy }

export default FoodApiController