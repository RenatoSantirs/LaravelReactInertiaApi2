import ContactApiController from './ContactApiController'
import AuthController from './AuthController'
import FoodApiController from './FoodApiController'
import StreamApiController from './StreamApiController'

const Api = {
    ContactApiController: Object.assign(ContactApiController, ContactApiController),
    AuthController: Object.assign(AuthController, AuthController),
    FoodApiController: Object.assign(FoodApiController, FoodApiController),
    StreamApiController: Object.assign(StreamApiController, StreamApiController),
}

export default Api