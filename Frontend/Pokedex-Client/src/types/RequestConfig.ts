import type { Pagination } from "../api"

export interface RequestConfig {
    apiToggle: APIToggle
    requestId: string
    request?: string | Pagination
    enabled?: boolean 
    holdingTimeInMinute?: number
}

export enum APIToggle {
    PokemonApi,
    TypeApi,
    AbilityApi,
    MoveApi,
    ChatApi
}

