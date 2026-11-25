using PokeApiNet;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Org.OpenAPITools.Converters
{
    /// <summary>
    /// A Resource Converter for the PokeAPI to Models Resource
    /// </summary>
    public class ApiResourceConverter
    {

        PokeApiClient pokeApiClient;

        /// <summary>
        /// 
        /// </summary>
        /// <param name="pokeApiClient"></param>
        public ApiResourceConverter(PokeApiClient pokeApiClient)
        {
            this.pokeApiClient = pokeApiClient;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="apiType"></param>
        /// <returns></returns>
        public async Task<Models.Type> ConvertAPITypeToType(PokeApiNet.Type apiType)
        {
            return new Models.Type
            {
                Id = apiType.Id,
                Name = apiType.Name,
            };
        }


        /// <summary>
        /// 
        /// </summary>
        /// <param name="apiAbility"></param>
        /// <returns></returns>
        public async Task<Models.Ability> ConvertApiAbilityToAbility (PokeApiNet.Ability apiAbility)
        {
            return new Models.Ability()
            {
                Id = apiAbility.Id,
                Name = apiAbility.Name,
                FlavorText = apiAbility.FlavorTextEntries.Find(entry => entry.Language.Name == "en").FlavorText,
                Effect = apiAbility.EffectEntries.Find(entry => entry.Language.Name == "en").Effect,
            };       
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="apiMove"></param>
        /// <returns></returns>
        public async Task<Models.Move> ConvertAPIMoveTOMove(PokeApiNet.Move apiMove)
        {
            try
            {
                PokeApiNet.Type apiType = await pokeApiClient.GetResourceAsync<PokeApiNet.Type>(apiMove.Type.Name);

                Models.Move move = new Models.Move
                {
                    Id = apiMove.Id,
                    Name = apiMove.Name,
                    Accuracy = apiMove.Accuracy != null ? apiMove.Accuracy.Value : 0,
                    Power = apiMove.Power != null ? apiMove.Power.Value : 0,
                    FlavorText = apiMove.FlavorTextEntries.Find(entry => entry.Language.Name == "en").FlavorText,
                    Pp = apiMove.Pp.Value,
                    Priority = apiMove.Priority,
                    Type = new Models.Type
                    {
                        Id = apiType.Id,
                        Name = apiType.Name
                    }

                };

                return move;
            }
            catch (Exception ex)
            {
                Console.Write(ex.Message);
                throw;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="apiPokemon"></param>
        /// <returns></returns>
        public async Task<Models.Pokemon> ConvertAPIPokemonToPokemon(PokeApiNet.Pokemon apiPokemon)
        {
            try
            {
                PokemonSpecies pokemonSpecies = await pokeApiClient.GetResourceAsync<PokemonSpecies>(apiPokemon.Name);
                List<Models.Ability> ablities = new List<Models.Ability>();
                List<Models.Move> moves = new List<Models.Move>();
                List<Models.Type> types = new List<Models.Type>();

                foreach (var item in apiPokemon.Abilities)
                {
                    PokeApiNet.Ability apiAbility = await pokeApiClient.GetResourceAsync<PokeApiNet.Ability>(item.Ability.Name);
                    ablities.Add(await ConvertApiAbilityToAbility(apiAbility));
                }

                foreach (var item in apiPokemon.Moves)
                {
                    PokeApiNet.Move apiMove = await pokeApiClient.GetResourceAsync<PokeApiNet.Move>(item.Move.Name);
                    moves.Add(await ConvertAPIMoveTOMove(apiMove));
                }

                foreach (var item in apiPokemon.Types)
                {
                    PokeApiNet.Type apiType = await pokeApiClient.GetResourceAsync<PokeApiNet.Type>(item.Type.Name);
                    types.Add(await ConvertAPITypeToType(apiType));
                }

                string pokemonDesc = pokemonSpecies.Genera.Find(formDescription => formDescription.Language.Name == "en").Genus ?? "";
                string pokemonflavor = pokemonSpecies.FlavorTextEntries.Find(entry => entry.Language.Name == "en").FlavorText ?? "";

                return new Models.Pokemon
                {
                    Id = apiPokemon.Id,
                    Name = apiPokemon.Name,
                    Height = apiPokemon.Height,
                    Order = apiPokemon.Order,
                    Description = pokemonDesc,
                    FlavorText =  pokemonflavor,
                    SpriteUrl = apiPokemon.Sprites.FrontDefault,
                    Abilities = ablities,
                    Moves = moves,
                    Types = types
                };
            }
            catch (Exception ex)
            {

                throw;
            }
        }

       
    }
}
