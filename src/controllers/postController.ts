import {Request, Response} from 'express';
import * as db from '../database/index';


//obtener todos los posts

export const getAllPosts = (req: Request, res: Response) => {
    try {
        const posts = db.getAllPosts();
        res.json({success: true, data: posts, count: posts.length});
    } catch (error) {
        res.json({success: false, message: 'Error fetching posts'});
    }
};


//crear un nuevo post (requiere estar autenticado)

export const createPost = (req: Request, res: Response) => {
    try {
        //userId y author info vienen del middleware de autenticación
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({success: false, message: 'Unauthorized'}
            );
        }

        const {type, title, description, category, image} = req.body;

        //validaciones

        if (!type || !title || !description || !category) {
            return res.status(400).json({success: false, message: 'All fields except image are required'}
            );
        }

        //obtener datos del usuario 
        //Aqui necesitarias obtener el usuario por su ID por ahora usaremos datos ficticios
        
        const newPost = db.createPost({
            type,
            title,
            description,
            category,
            image,
            userId,
            authorName: req.user?.name || 'Unknown',
            authorCarnet: req.user?.carnet || 'Unknown'
        });

        res.status(201).json({success: true, data: newPost});
    } catch (error) {
        res.status(400).json({success: false, message: 'Error creating post'}
        );
    }   
};

//Obtener un post específico 

export const getPostById = (req: Request, res: Response) => {
    try {
        const post = db.getPostById(String(req.params.postId));

        if (!post) {
            return res.status(404).json({success: false, message: 'Post not found'}
            );
        }

        res.json({success: true, data: post});
    } catch (error) {
        res.status(400).json({success: false, message: 'Error fetching post'}
        );
    }
};

//actualizar un post (requiere ser el autor o admin)

export const updatePost = (req: Request, res: Response) => {
    try {
        const userId = String(req.user?.id);
        const postId = String(req.params.postId);
        const {title, description, status} = req.body;


        const post = db.getPostById(postId);

        if (!post) {
            return res.status(404).json({success: false, message: 'Post not found'}
            );
        }

        //verificar si el usuario es el autor o admin

        if (post.userId !== userId && req.user?.role !== 'admin') {
            return res.status(403).json({success: false, message: 'You do not have permission to edit this post'}
            );
        }


        const updatedPost = db.updatePost(postId, {title: title || post.title, description: description || post.description, status: status || post.status
        });

        res.json({success: true, data: updatedPost, message: 'Post updated successfully'});
    } catch (error) {
        res.status(400).json({success: false, message: 'Error updating post'}
        );
    }
};

//eliminar un post (requiere ser el autor o admin)

export const deletePost = (req: Request, res: Response) => {
    try {
        const userId = String(req.user?.id);
        const postId = String(req.params.postId);

        const post = db.getPostById(postId);

        if (!post) {
            return res.status(404).json({success: false, message: 'Post not found'}
            );
        }

        //verificar si el usuario es el autor o admin

        if (post.userId !== userId && req.user?.role !== 'admin') {
            return res.status(403).json({success: false, message: 'You do not have permission to delete this post'}
            );
        }

        db.deletePost(postId);

        res.json({success: true, message: 'Post deleted successfully'});
    } catch (error) {
        res.status(400).json({success: false, message: 'Error deleting post'}
        );
    }
};
        
        
        