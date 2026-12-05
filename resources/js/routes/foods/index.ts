import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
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
* @see \App\Http\Controllers\FoodController::index
* @see app/Http/Controllers/FoodController.php:15
* @route '/foods'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/foods',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\FoodController::index
* @see app/Http/Controllers/FoodController.php:15
* @route '/foods'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\FoodController::index
* @see app/Http/Controllers/FoodController.php:15
* @route '/foods'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::index
* @see app/Http/Controllers/FoodController.php:15
* @route '/foods'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\FoodController::index
* @see app/Http/Controllers/FoodController.php:15
* @route '/foods'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::index
* @see app/Http/Controllers/FoodController.php:15
* @route '/foods'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::index
* @see app/Http/Controllers/FoodController.php:15
* @route '/foods'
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
* @see \App\Http\Controllers\FoodController::store
* @see app/Http/Controllers/FoodController.php:28
* @route '/foods'
*/
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/foods',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\FoodController::store
* @see app/Http/Controllers/FoodController.php:28
* @route '/foods'
*/
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\FoodController::store
* @see app/Http/Controllers/FoodController.php:28
* @route '/foods'
*/
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\FoodController::store
* @see app/Http/Controllers/FoodController.php:28
* @route '/foods'
*/
const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: store.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\FoodController::store
* @see app/Http/Controllers/FoodController.php:28
* @route '/foods'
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
* @see \App\Http\Controllers\FoodController::show
* @see app/Http/Controllers/FoodController.php:0
* @route '/foods/{food}'
*/
export const show = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/foods/{food}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\FoodController::show
* @see app/Http/Controllers/FoodController.php:0
* @route '/foods/{food}'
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
* @see \App\Http\Controllers\FoodController::show
* @see app/Http/Controllers/FoodController.php:0
* @route '/foods/{food}'
*/
show.get = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::show
* @see app/Http/Controllers/FoodController.php:0
* @route '/foods/{food}'
*/
show.head = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\FoodController::show
* @see app/Http/Controllers/FoodController.php:0
* @route '/foods/{food}'
*/
const showForm = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::show
* @see app/Http/Controllers/FoodController.php:0
* @route '/foods/{food}'
*/
showForm.get = (args: { food: string | number } | [food: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::show
* @see app/Http/Controllers/FoodController.php:0
* @route '/foods/{food}'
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
* @see \App\Http\Controllers\FoodController::update
* @see app/Http/Controllers/FoodController.php:44
* @route '/foods/{food}'
*/
export const update = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/foods/{food}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\FoodController::update
* @see app/Http/Controllers/FoodController.php:44
* @route '/foods/{food}'
*/
update.url = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { food: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { food: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            food: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        food: typeof args.food === 'object'
        ? args.food.id
        : args.food,
    }

    return update.definition.url
            .replace('{food}', parsedArgs.food.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\FoodController::update
* @see app/Http/Controllers/FoodController.php:44
* @route '/foods/{food}'
*/
update.put = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

/**
* @see \App\Http\Controllers\FoodController::update
* @see app/Http/Controllers/FoodController.php:44
* @route '/foods/{food}'
*/
update.patch = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

/**
* @see \App\Http\Controllers\FoodController::update
* @see app/Http/Controllers/FoodController.php:44
* @route '/foods/{food}'
*/
const updateForm = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\FoodController::update
* @see app/Http/Controllers/FoodController.php:44
* @route '/foods/{food}'
*/
updateForm.put = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: update.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'PUT',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\FoodController::update
* @see app/Http/Controllers/FoodController.php:44
* @route '/foods/{food}'
*/
updateForm.patch = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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

/**
* @see \App\Http\Controllers\FoodController::destroy
* @see app/Http/Controllers/FoodController.php:52
* @route '/foods/{food}'
*/
export const destroy = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/foods/{food}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\FoodController::destroy
* @see app/Http/Controllers/FoodController.php:52
* @route '/foods/{food}'
*/
destroy.url = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { food: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { food: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            food: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        food: typeof args.food === 'object'
        ? args.food.id
        : args.food,
    }

    return destroy.definition.url
            .replace('{food}', parsedArgs.food.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\FoodController::destroy
* @see app/Http/Controllers/FoodController.php:52
* @route '/foods/{food}'
*/
destroy.delete = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

/**
* @see \App\Http\Controllers\FoodController::destroy
* @see app/Http/Controllers/FoodController.php:52
* @route '/foods/{food}'
*/
const destroyForm = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

/**
* @see \App\Http\Controllers\FoodController::destroy
* @see app/Http/Controllers/FoodController.php:52
* @route '/foods/{food}'
*/
destroyForm.delete = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: destroy.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'DELETE',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'post',
})

destroy.form = destroyForm

/**
* @see \App\Http\Controllers\FoodController::create
* @see app/Http/Controllers/FoodController.php:23
* @route '/foods/create'
*/
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/foods/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\FoodController::create
* @see app/Http/Controllers/FoodController.php:23
* @route '/foods/create'
*/
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\FoodController::create
* @see app/Http/Controllers/FoodController.php:23
* @route '/foods/create'
*/
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::create
* @see app/Http/Controllers/FoodController.php:23
* @route '/foods/create'
*/
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\FoodController::create
* @see app/Http/Controllers/FoodController.php:23
* @route '/foods/create'
*/
const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::create
* @see app/Http/Controllers/FoodController.php:23
* @route '/foods/create'
*/
createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::create
* @see app/Http/Controllers/FoodController.php:23
* @route '/foods/create'
*/
createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: create.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

create.form = createForm

/**
* @see \App\Http\Controllers\FoodController::edit
* @see app/Http/Controllers/FoodController.php:38
* @route '/foods/{food}/edit'
*/
export const edit = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/foods/{food}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\FoodController::edit
* @see app/Http/Controllers/FoodController.php:38
* @route '/foods/{food}/edit'
*/
edit.url = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { food: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { food: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            food: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        food: typeof args.food === 'object'
        ? args.food.id
        : args.food,
    }

    return edit.definition.url
            .replace('{food}', parsedArgs.food.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\FoodController::edit
* @see app/Http/Controllers/FoodController.php:38
* @route '/foods/{food}/edit'
*/
edit.get = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::edit
* @see app/Http/Controllers/FoodController.php:38
* @route '/foods/{food}/edit'
*/
edit.head = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\FoodController::edit
* @see app/Http/Controllers/FoodController.php:38
* @route '/foods/{food}/edit'
*/
const editForm = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::edit
* @see app/Http/Controllers/FoodController.php:38
* @route '/foods/{food}/edit'
*/
editForm.get = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\FoodController::edit
* @see app/Http/Controllers/FoodController.php:38
* @route '/foods/{food}/edit'
*/
editForm.head = (args: { food: number | { id: number } } | [food: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: edit.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

edit.form = editForm

const foods = {
    index: Object.assign(index, index),
    store: Object.assign(store, store),
    show: Object.assign(show, show),
    update: Object.assign(update, update),
    destroy: Object.assign(destroy, destroy),
    create: Object.assign(create, create),
    edit: Object.assign(edit, edit),
}

export default foods