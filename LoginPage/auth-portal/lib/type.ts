export interface User{
    id : number,
    username : string
}

export interface LoginCredentials{
    username : string,
    password : string
}

export interface TokenPair{
    access : string,
    refresh : string
}