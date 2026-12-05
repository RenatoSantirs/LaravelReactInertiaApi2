import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\WebhookController::webhook
* @see app/Http/Controllers/WebhookController.php:16
* @route '/webhook/mercadopago'
*/
export const webhook = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: webhook.url(options),
    method: 'post',
})

webhook.definition = {
    methods: ["post"],
    url: '/webhook/mercadopago',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\WebhookController::webhook
* @see app/Http/Controllers/WebhookController.php:16
* @route '/webhook/mercadopago'
*/
webhook.url = (options?: RouteQueryOptions) => {
    return webhook.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\WebhookController::webhook
* @see app/Http/Controllers/WebhookController.php:16
* @route '/webhook/mercadopago'
*/
webhook.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: webhook.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\WebhookController::webhook
* @see app/Http/Controllers/WebhookController.php:16
* @route '/webhook/mercadopago'
*/
const webhookForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: webhook.url(options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\WebhookController::webhook
* @see app/Http/Controllers/WebhookController.php:16
* @route '/webhook/mercadopago'
*/
webhookForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: webhook.url(options),
    method: 'post',
})

webhook.form = webhookForm

const WebhookController = { webhook }

export default WebhookController