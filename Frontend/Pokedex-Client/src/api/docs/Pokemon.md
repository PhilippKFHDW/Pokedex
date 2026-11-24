# Pokemon


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **number** |  | [default to undefined]
**name** | **string** |  | [default to undefined]
**height** | **number** |  | [optional] [default to undefined]
**order** | **number** |  | [optional] [default to undefined]
**abilities** | [**Array&lt;Ability&gt;**](Ability.md) |  | [optional] [default to undefined]
**moves** | [**Array&lt;Move&gt;**](Move.md) |  | [optional] [default to undefined]
**types** | [**Array&lt;Type&gt;**](Type.md) |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**flavorText** | **string** |  | [optional] [default to undefined]
**spriteUrl** | **string** |  | [optional] [default to undefined]

## Example

```typescript
import { Pokemon } from './api';

const instance: Pokemon = {
    id,
    name,
    height,
    order,
    abilities,
    moves,
    types,
    description,
    flavorText,
    spriteUrl,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
