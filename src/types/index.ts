//usuarios

export interface User {
    id: string;
    carnet:string;
    name: string;
    password: string;
    role: 'admin' | 'user';
}

export interface RegisterDT {
    carnet: string;
    name: string;
    password: string;
    role: 'admin' | 'user';
    confirmPassword: string;
}

export interface LoginDT {
    carnet: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    user: {
        id: string;
        carnet: string;
        name: string;
        role: 'admin' | 'user';
    }
}

//Post 

export interface Post {
    id: string;
    type: 'lost' | 'found';
    title: string;
    description: string;
    category: string;
    image?: string;
    createdAt: Date;
    expireAt: Date;
    userId: string;
    user: {
        name: string;
        carnet: string;
    };
    status: 'active' | 'expired';
}

export interface CreatePostDT {
    type: 'lost' | 'found';
    title: string;
    description: string;
    category: string;
    image?: string;
    expireAt: Date;
}

export interface UpdatePostDT {
    type?: 'lost' | 'found';
    title?: string;
    description?: string;
    category?: string;
    image?: string;
    expireAt?: Date;
}

