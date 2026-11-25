import { AbilityApi, ChatApi, MoveApi, PokemonApi, TypeApi } from "../api";

class APIService {
    static #instance: APIService;

    public pokemonApi: PokemonApi;
    public typeApi: TypeApi;
    public moveApi: MoveApi;
    public chatApi: ChatApi;
    public abilityApi: AbilityApi;


    private constructor(){
        this.pokemonApi = new PokemonApi();
        this.typeApi = new TypeApi();
        this.moveApi = new MoveApi();
        this.abilityApi = new AbilityApi();
        this.chatApi = new ChatApi();
    }

    public static get instance(): APIService {
        if(!APIService.#instance) {
            APIService.#instance = new APIService();
        }

        return this.#instance;
    }
}

export default APIService;