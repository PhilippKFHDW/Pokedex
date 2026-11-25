import { useQuery } from "@tanstack/react-query";
import { APIToggle, type RequestConfig } from "../types/RequestConfig";
import APIService from "../services/api-Service";

const useMultyData = (requestConfig: RequestConfig) => {
    var limit = 20;
    var offset = 0;

    if(typeof requestConfig.request !== "string" && requestConfig.request) {
        limit = requestConfig.request.limit ?? limit;
        offset = requestConfig.request.offset ?? offset;
    }
    
    const {data, error, isLoading} = useQuery(
        {
            queryKey: [requestConfig.apiToggle + requestConfig.requestId + limit + offset],
            queryFn: () => {
                switch(requestConfig.apiToggle) {
                    case APIToggle.AbilityApi: return APIService.instance.abilityApi.getAbilities(limit,offset) ;
                    case APIToggle.ChatApi: return ;
                    case APIToggle.MoveApi: return APIService.instance.moveApi.getMoves(limit,offset);
                    case APIToggle.PokemonApi: return APIService.instance.pokemonApi.getPokemon(limit,offset);
                    case APIToggle.TypeApi: return APIService.instance.typeApi.getTypes(limit,offset);
                }
            },
            enabled: requestConfig.enabled,
            staleTime: requestConfig.holdingTimeInMinute ? 1000 * 60 * requestConfig.holdingTimeInMinute : 0,
        }
    )

    return {data , error ,isLoading}
}

export default useMultyData;