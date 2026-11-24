# PokemonApi

All URIs are relative to */api*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**getPokemon**](#getpokemon) | **GET** /pokemon | Get paginated Pokémon|
|[**getPokemonByIdentifier**](#getpokemonbyidentifier) | **GET** /pokemon/{identifier} | Get a Pokémon by id or name|

# **getPokemon**
> PokemonPage getPokemon()


### Example

```typescript
import {
    PokemonApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PokemonApi(configuration);

let limit: number; //Maximum number of items to return (optional) (default to 20)
let offset: number; //Number of items to skip (optional) (default to 0)

const { status, data } = await apiInstance.getPokemon(
    limit,
    offset
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **limit** | [**number**] | Maximum number of items to return | (optional) defaults to 20|
| **offset** | [**number**] | Number of items to skip | (optional) defaults to 0|


### Return type

**PokemonPage**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | A paginated list of Pokémon |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPokemonByIdentifier**
> Pokemon getPokemonByIdentifier()


### Example

```typescript
import {
    PokemonApi,
    Configuration
} from './api';

const configuration = new Configuration();
const apiInstance = new PokemonApi(configuration);

let identifier: string; //Pokémon id or name (default to undefined)

const { status, data } = await apiInstance.getPokemonByIdentifier(
    identifier
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **identifier** | [**string**] | Pokémon id or name | defaults to undefined|


### Return type

**Pokemon**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Pokémon found |  -  |
|**404** | Pokémon not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

