import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\PaymentController::createPreference
* @see app/Http/Controllers/PaymentController.php:13
* @route '/products/{product}/pay'
*/
export const createPreference = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: createPreference.url(args, options),
    method: 'post',
})

createPreference.definition = {
    methods: ["post"],
    url: '/products/{product}/pay',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PaymentController::createPreference
* @see app/Http/Controllers/PaymentController.php:13
* @route '/products/{product}/pay'
*/
createPreference.url = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { product: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { product: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            product: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        product: typeof args.product === 'object'
        ? args.product.id
        : args.product,
    }

    return createPreference.definition.url
            .replace('{product}', parsedArgs.product.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PaymentController::createPreference
* @see app/Http/Controllers/PaymentController.php:13
* @route '/products/{product}/pay'
*/
createPreference.post = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: createPreference.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PaymentController::createPreference
* @see app/Http/Controllers/PaymentController.php:13
* @route '/products/{product}/pay'
*/
const createPreferenceForm = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: createPreference.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\PaymentController::createPreference
* @see app/Http/Controllers/PaymentController.php:13
* @route '/products/{product}/pay'
*/
createPreferenceForm.post = (args: { product: number | { id: number } } | [product: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: createPreference.url(args, options),
    method: 'post',
})

createPreference.form = createPreferenceForm

const PaymentController = { createPreference }

export default PaymentController