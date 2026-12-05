import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Admin\OrderReturnApprovalController::approve
* @see app/Http/Controllers/Admin/OrderReturnApprovalController.php:13
* @route '/admin/returns/{return}/approve'
*/
export const approve = (args: { return: number | { id: number } } | [returnParam: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

approve.definition = {
    methods: ["post"],
    url: '/admin/returns/{return}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Admin\OrderReturnApprovalController::approve
* @see app/Http/Controllers/Admin/OrderReturnApprovalController.php:13
* @route '/admin/returns/{return}/approve'
*/
approve.url = (args: { return: number | { id: number } } | [returnParam: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { return: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { return: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            return: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        return: typeof args.return === 'object'
        ? args.return.id
        : args.return,
    }

    return approve.definition.url
            .replace('{return}', parsedArgs.return.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Admin\OrderReturnApprovalController::approve
* @see app/Http/Controllers/Admin/OrderReturnApprovalController.php:13
* @route '/admin/returns/{return}/approve'
*/
approve.post = (args: { return: number | { id: number } } | [returnParam: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\OrderReturnApprovalController::approve
* @see app/Http/Controllers/Admin/OrderReturnApprovalController.php:13
* @route '/admin/returns/{return}/approve'
*/
const approveForm = (args: { return: number | { id: number } } | [returnParam: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approve.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\Admin\OrderReturnApprovalController::approve
* @see app/Http/Controllers/Admin/OrderReturnApprovalController.php:13
* @route '/admin/returns/{return}/approve'
*/
approveForm.post = (args: { return: number | { id: number } } | [returnParam: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: approve.url(args, options),
    method: 'post',
})

approve.form = approveForm

const OrderReturnApprovalController = { approve }

export default OrderReturnApprovalController