//Basically we are creating a wrapper because humlog kai baar db se baat karenge or har baar hume async and try-catch use karna hoga.
//So this is one of the most common the professional way, humlog asyncHandler naam ka ek higher order function create karte hai jo ki ek wrapper hai



//using higer order functions: ya to function ko as a parameter accept karte hai ya ek function ko return karte hai
// **PROMISE WALA WRAPPER 
// const asyncHandler = (requestHandler) => {
//     return (req, res, next) => {
//         Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err))
//     }
// }
// agr easy way me smjhna chahe to: jo try ke ander tha wo resolve ke andar chla gya or catch yha bhi same hi hai.. or async/await ki jagah Promise likh diya




//**TRY-CATCH WALA WRAPPER
// humne ek function liya or usko dusre function me bhej diya ki async-await hai.
//jo function humne liya usme se hum req, res, or next extract kar lete hai
const asyncHandler = (fn) => async (req, res, next) => {
    try {

        await fn(req, res, next)

    } catch (error) {
        res.status(error.code || 500).json({
            success: false,
            message: error.message
        })
    }
}
//iska meaning hai: const asyncHandler = (fn) => {async() => {}}
// we are taking fn as a parameter for another function


export { asyncHandler }