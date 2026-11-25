import { useQuery } from "@tanstack/react-query";
import { APIToggle, type RequestConfig } from "../types/RequestConfig";
import APIService from "../services/api-Service";


const useData = (requestConfig: RequestConfig) => {

    const {data, error, isLoading} = useQuery(
        {
            queryKey: [requestConfig.apiToggle + requestConfig.requestId],
            queryFn: () => {
                switch(requestConfig.apiToggle) {
                    case APIToggle.AbilityApi: return APIService.instance.abilityApi.getAbilityByIdentifier(requestConfig.request as string) ;
                    case APIToggle.ChatApi: return ;
                    case APIToggle.MoveApi: return APIService.instance.moveApi.getMoveByIdentifier(requestConfig.request as string);
                    case APIToggle.PokemonApi: return APIService.instance.pokemonApi.getPokemonByIdentifier(requestConfig.request as string) ;
                    case APIToggle.TypeApi: return APIService.instance.typeApi.getTypeByIdentifier(requestConfig.request as string);
                }
            },
            enabled: requestConfig.enabled,
            staleTime: requestConfig.holdingTimeInMinute ? 1000 * 60 * requestConfig.holdingTimeInMinute : 0,
        }
    )

    return {data , error ,isLoading}
}

export default useData;