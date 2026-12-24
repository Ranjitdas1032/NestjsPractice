export interface Render{
    id : number,
    title : string,
    image : string,
    resolution : "4K" | "8K" |"16K",
    category : "exterior" | "interior",
    client : string,
    made_by : string,
    approved_by : string | null,
    tags : string[],
    summary : string,
    upload_time : string,
    update_time : string
}

export interface LoginCredentials{
    username : string,
    password : string
}

export interface TokenPair {
    access : string,
    refresh : string
}