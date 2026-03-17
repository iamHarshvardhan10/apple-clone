import jwt from 'jsonwebtoken'

// USER AUTHENTICATION 
export const isAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.body.token || req.headers('Authorization')?.replace('Bearer ', "")

        console.log(token)

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Token Missing',
                error: error.message
            })
        }
        // verify token
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
            console.log(decoded)
            req.user = decoded
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "Invalid token",
                error: error.message
            })
        }
        next()
    } catch (error) {

    }
}



// ADMIN ROLE 

export const isAdmin = async (req, res) => {
    try {
        if (req.user.role !== 'Admin') {
            return res.status(401).json({
                message: 'This Protected Route only access by ADMIN'
            })
        }

        next()
    } catch (error) {
        return res.status(500).json({
            message: 'Internal Server Error',
            success: false,
            error: error.message
        })
    }
}