import { User, Post} from '../types/index' ;
import bcrypt from 'bcrypt'; 

// usuarios

let users: User[] = [];

//generar un ID único para cada usuario

function generateUserId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2);
}

//validad carnet único

export function isValidCarnet(carnet: string): boolean {
    return !users.some(user => user.carnet === carnet);
}

//crear un nuevo usuario

export async function createUser(
    carnet: string,
    name: string,
    password: string,
    role: 'admin' | 'user'): Promise<User> {
    if (!isValidCarnet(carnet)) {
        throw new Error('Carnet already exists');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: User = {
        id: generateUserId(),
        carnet,
        name,
        password: hashedPassword,
        role
    };
    users.push(newUser);
    return newUser;
}


//buscar usuario por carnet

export function findUserByCarnet(carnet: string): User | undefined {
    return users.find(user => user.carnet === carnet);
}

// verificar contraseña

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
}

//POST

let posts: Post[] = [];

export function getAllPosts(): Post[] {
    const now = new Date();
    posts = posts.filter(post => post.expireAt > now);

    return posts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}


export function createPost(data: {
    type: 'lost' | 'found';
    title: string;
    description: string;
    category: string;
    image?: string;
    userId: string;
    authorName: string;
    authorCarnet: string;
}): Post {
    const newPost: Post = {
        id: generateUserId(),
        type: data.type,
        title: data.title,
        description: data.description,
        category: data.category,
        image: data.image,
        createdAt: new Date(),
        expireAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Expira en 7 días
        userId: data.userId,
        user: {
            name: data.authorName,
            carnet: data.authorCarnet
        },
        status: 'active'
    };
    posts.push(newPost);
    return newPost;
}

export function getPostById(id: string): Post | undefined {
    return posts.find(post => post.id === id);
}

export function updatePost(
    id: string, data: Partial<Post>): Post | undefined {
    const postIndex = posts.findIndex(post => post.id === id);
    if (postIndex === -1) return undefined;

    posts[postIndex] = { ...posts[postIndex], ...data };
    return posts[postIndex];
}   

export function deletePost(id: string): boolean {
    const postIndex = posts.findIndex(post => post.id === id);
    if (postIndex === -1) return false;
    
    posts.splice(postIndex, 1);
    return true;
}


export function cleanExpiredPosts(): void {
    const now = new Date();
    posts = posts.filter(post => post.expireAt > now);
}



