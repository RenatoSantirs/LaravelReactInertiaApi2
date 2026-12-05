import Api from './Api'
import UserController from './UserController'
import ContactController from './ContactController'
import ProductController from './ProductController'
import FoodController from './FoodController'
import StreamController from './StreamController'
import Settings from './Settings'
import Auth from './Auth'
import PaymentController from './PaymentController'
import WebhookController from './WebhookController'
import CartController from './CartController'
import CheckoutController from './CheckoutController'
import StoreController from './StoreController'
import OrderController from './OrderController'
import OrderItemReturnController from './OrderItemReturnController'
import Admin from './Admin'

const Controllers = {
    Api: Object.assign(Api, Api),
    UserController: Object.assign(UserController, UserController),
    ContactController: Object.assign(ContactController, ContactController),
    ProductController: Object.assign(ProductController, ProductController),
    FoodController: Object.assign(FoodController, FoodController),
    StreamController: Object.assign(StreamController, StreamController),
    Settings: Object.assign(Settings, Settings),
    Auth: Object.assign(Auth, Auth),
    PaymentController: Object.assign(PaymentController, PaymentController),
    WebhookController: Object.assign(WebhookController, WebhookController),
    CartController: Object.assign(CartController, CartController),
    CheckoutController: Object.assign(CheckoutController, CheckoutController),
    StoreController: Object.assign(StoreController, StoreController),
    OrderController: Object.assign(OrderController, OrderController),
    OrderItemReturnController: Object.assign(OrderItemReturnController, OrderItemReturnController),
    Admin: Object.assign(Admin, Admin),
}

export default Controllers