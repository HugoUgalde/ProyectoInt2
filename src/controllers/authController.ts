import {Request, Response} from 'express';
import * as db from '../database/index';
import {createToken} from '../middleware/auth';
import {RegisterDT, LoginDT} from '../types/index';


//Registro

export const register = async (req: Request, res: Response) => {
    try{
        const {carnet, name, password, role, confirmPassword} = req.body as RegisterDT;
        
        //validaciones

        if (!carnet || !name || !password || !role || !confirmPassword) {
            return res.status(400).json({success: false, message: 'All fields are required'}
            );
        } 

        //validad carnet único

        if (!db.isValidCarnet(carnet)) {
            return res.status(400).json({success: false, message: 'Carnet already exists'
            });
        }
        //validar confirm password

        if(password !== confirmPassword) {
            return res.status(400).json({success: false, message: 'Passwords do not match'
            });
        }

        //validar que la contraseña tenga al menos 6 caracteres
        if(password.length < 6) {
            return res.status(400).json({success: false, message: 'Password must be at least 6 characters long'
            });
        }

        //crear usuario
        const newUser = await db.createUser(carnet, name, password, role);

        //crear token
        const token = createToken({id: '', carnet, name, role});
          
        res.status(201).json({success: true, message: 'User registered successfully', data: {token, user: {id: '', carnet, name, role
           }
         }
     });

    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        res.status(400).json({success: false, message: errorMessage
        });
    }
};

//Login

export const Login = async (req: Request, res: Response) => {
    try {
        const {carnet, password} = req.body as LoginDT; 

        //validaciones

        if (!carnet || !password) {
            return res.status(400).json({success: false, message: 'All fields are required'
            });
        }   

        //buscar usuario por carnet

        const user = db.findUserByCarnet(carnet);

        if (!user) {
            return res.status(400).json({success: false, message: 'Invalid carnet or password'
            });
        }
        //verificar contraseña

        const isPasswordValid = await db.verifyPassword(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({success: false, message: 'Invalid carnet or password'
            });
        }

        //crear token

        const token = createToken({id: user.id, carnet: user.carnet, name: user.name, role: user.role});

        res.status(200).json({success: true, message: 'Login successful', data: {token, user: {id: user.id, carnet: user.carnet, name: user.name, role: user.role
            }
        }
    });
    } catch (error) {
        res.status(400).json({success: false, message: ' Error in server ' //Error en el servidor
        });
    }   
};

