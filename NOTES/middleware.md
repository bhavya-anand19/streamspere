## Middleware kisliye hota hai:

- Client -> hits url (eg: instagram)
                |
    login: check middleware
                |
               Next    
                |
- Response: Bhavya Anand's instagram  

like that there are multiple middlewares to put check before providing the response

--normal format: app.get("/something", (req, res) => {

})

--but actually: (err, req, res, next)
next is a flag matlab request aaya middleware me gya, pass ho gya to next fir next middleware pass ho gya to next fir response and next discarded.