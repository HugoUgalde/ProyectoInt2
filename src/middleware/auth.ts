import {Request, Response, NextFunction} from 'express';
import jwt from 'jsonwebtoken';
//import {findUserByCarnet} from '../database';

//Extender el tipo de Request para incluir user

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                carnet: string;
                name: string;
                role: 'admin' | 'user';
            }
        }
    }  
}

const secret = process.env.JWT_SECRET || 'default_secret';

//funcion para crear token
export function createToken(user: {id: string; carnet: string; name: string; role: 'admin' | 'user'}): string {
    return jwt.sign(user, secret, {expiresIn: '24h'}// el token expira en 24 horas
    );
}


//middleware para verificar token
 export function verifyToken(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({success: false, message: 'No token provided'} 
        ); 
 }
    try {
        const decoded = jwt.verify(token, secret) as {id: string; carnet: string; name: string; role: 'admin' | 'user'};
        req.user = decoded.id ? decoded : undefined;
        next();
    } catch (error) {
        return res.status(401).json({success: false, message: 'Invalid token'}
        ); 
    }   
}