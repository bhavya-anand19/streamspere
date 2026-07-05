class ApiError extends Error {
    constructor(
        statusCode,
        message = "Something went wrong!",
        errors = [],
        stack = ""
    ) {
        super(message)
        // parent class ke constructor ko initialise karne ke liye -> super keyword
        // agr ye nhi hoga to parent class initialise hi nhi hoga or agr wo nhi initialise hoga to child class bhi initialise nhi hoga
        this.statusCode = statusCode
        this.data = null
        this.message = message
        this.success = false
        this.errors = errors

        if (stack) {

            this.stack = stack
        }
        else {
            Error.captureStackTrace(this, this.constructor)
        }
    }
}

export { ApiError }